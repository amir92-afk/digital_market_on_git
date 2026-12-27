// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (
  modules,
  entry,
  mainEntry,
  parcelRequireName,
  externals,
  distDir,
  publicUrl,
  devServer
) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var importMap = previousRequire.i || {};
  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        if (externals[name]) {
          return externals[name];
        }
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        globalObject
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      if (res === false) {
        return {};
      }
      // Synthesize a module to follow re-exports.
      if (Array.isArray(res)) {
        var m = {__esModule: true};
        res.forEach(function (v) {
          var key = v[0];
          var id = v[1];
          var exp = v[2] || v[0];
          var x = newRequire(id);
          if (key === '*') {
            Object.keys(x).forEach(function (key) {
              if (
                key === 'default' ||
                key === '__esModule' ||
                Object.prototype.hasOwnProperty.call(m, key)
              ) {
                return;
              }

              Object.defineProperty(m, key, {
                enumerable: true,
                get: function () {
                  return x[key];
                },
              });
            });
          } else if (exp === '*') {
            Object.defineProperty(m, key, {
              enumerable: true,
              value: x,
            });
          } else {
            Object.defineProperty(m, key, {
              enumerable: true,
              get: function () {
                if (exp === 'default') {
                  return x.__esModule ? x.default : x;
                }
                return x[exp];
              },
            });
          }
        });
        return m;
      }
      return newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.require = nodeRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.distDir = distDir;
  newRequire.publicUrl = publicUrl;
  newRequire.devServer = devServer;
  newRequire.i = importMap;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  // Only insert newRequire.load when it is actually used.
  // The code in this file is linted against ES5, so dynamic import is not allowed.
  // INSERT_LOAD_HERE

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });
    }
  }
})({"cCbRT":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "b7eef961e8f71c55";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_SERVER_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_SERVER_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , disposedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ , bundleNotFound = false;
function getHostname() {
    return HMR_HOST || (typeof location !== 'undefined' && location.protocol.indexOf('http') === 0 ? location.hostname : 'localhost');
}
function getPort() {
    return HMR_PORT || (typeof location !== 'undefined' ? location.port : HMR_SERVER_PORT);
}
// eslint-disable-next-line no-redeclare
let WebSocket = globalThis.WebSocket;
if (!WebSocket && typeof module.bundle.root === 'function') try {
    // eslint-disable-next-line no-global-assign
    WebSocket = module.bundle.root('ws');
} catch  {
// ignore.
}
var hostname = getHostname();
var port = getPort();
var protocol = HMR_SECURE || typeof location !== 'undefined' && location.protocol === 'https:' && ![
    'localhost',
    '127.0.0.1',
    '0.0.0.0'
].includes(hostname) ? 'wss' : 'ws';
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if (!parent || !parent.isParcelRequire) {
    // Web extension context
    var extCtx = typeof browser === 'undefined' ? typeof chrome === 'undefined' ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes('test.js');
    }
    var ws;
    if (HMR_USE_SSE) ws = new EventSource('/__parcel_hmr');
    else try {
        // If we're running in the dev server's node runner, listen for messages on the parent port.
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) {
            parentPort.on('message', async (message)=>{
                try {
                    await handleMessage(message);
                    parentPort.postMessage('updated');
                } catch  {
                    parentPort.postMessage('restart');
                }
            });
            // After the bundle has finished running, notify the dev server that the HMR update is complete.
            queueMicrotask(()=>parentPort.postMessage('ready'));
        }
    } catch  {
        if (typeof WebSocket !== 'undefined') try {
            ws = new WebSocket(protocol + '://' + hostname + (port ? ':' + port : '') + '/');
        } catch (err) {
            // Ignore cloudflare workers error.
            if (err.message && !err.message.includes('Disallowed operation called within global scope')) console.error(err.message);
        }
    }
    if (ws) {
        // $FlowFixMe
        ws.onmessage = async function(event /*: {data: string, ...} */ ) {
            var data /*: HMRMessage */  = JSON.parse(event.data);
            await handleMessage(data);
        };
        if (ws instanceof WebSocket) {
            ws.onerror = function(e) {
                if (e.message) console.error(e.message);
            };
            ws.onclose = function() {
                console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
            };
        }
    }
}
async function handleMessage(data /*: HMRMessage */ ) {
    checkedAssets = {} /*: {|[string]: boolean|} */ ;
    disposedAssets = {} /*: {|[string]: boolean|} */ ;
    assetsToAccept = [];
    assetsToDispose = [];
    bundleNotFound = false;
    if (data.type === 'reload') fullReload();
    else if (data.type === 'update') {
        // Remove error overlay if there is one
        if (typeof document !== 'undefined') removeErrorOverlay();
        let assets = data.assets;
        // Handle HMR Update
        let handled = assets.every((asset)=>{
            return asset.type === 'css' || asset.type === 'js' && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
        });
        // Dispatch a custom event in case a bundle was not found. This might mean
        // an asset on the server changed and we should reload the page. This event
        // gives the client an opportunity to refresh without losing state
        // (e.g. via React Server Components). If e.preventDefault() is not called,
        // we will trigger a full page reload.
        if (handled && bundleNotFound && assets.some((a)=>a.envHash !== HMR_ENV_HASH) && typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') handled = !window.dispatchEvent(new CustomEvent('parcelhmrreload', {
            cancelable: true
        }));
        if (handled) {
            console.clear();
            // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
            if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') window.dispatchEvent(new CustomEvent('parcelhmraccept'));
            await hmrApplyUpdates(assets);
            hmrDisposeQueue();
            // Run accept callbacks. This will also re-execute other disposed assets in topological order.
            let processedAssets = {};
            for(let i = 0; i < assetsToAccept.length; i++){
                let id = assetsToAccept[i][1];
                if (!processedAssets[id]) {
                    hmrAccept(assetsToAccept[i][0], id);
                    processedAssets[id] = true;
                }
            }
        } else fullReload();
    }
    if (data.type === 'error') {
        // Log parcel errors to console
        for (let ansiDiagnostic of data.diagnostics.ansi){
            let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
            console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + '\n' + stack + '\n\n' + ansiDiagnostic.hints.join('\n'));
        }
        if (typeof document !== 'undefined') {
            // Render the fancy html overlay
            removeErrorOverlay();
            var overlay = createErrorOverlay(data.diagnostics.html);
            // $FlowFixMe
            document.body.appendChild(overlay);
        }
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="${protocol === 'wss' ? 'https' : 'http'}://${hostname}:${port}/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, '') : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + '</div>').join('')}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ''}
      </div>
    `;
    }
    errorHTML += '</div>';
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if (typeof location !== 'undefined' && 'reload' in location) location.reload();
    else if (typeof extCtx !== 'undefined' && extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
    else try {
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) parentPort.postMessage('restart');
    } catch (err) {
        console.error("[parcel] \u26A0\uFE0F An HMR update was not accepted. Please restart the process.");
    }
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute('href');
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute('href', // $FlowFixMe
    href.split('?')[0] + '?' + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout || typeof document === 'undefined') return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute('href');
            var hostname = getHostname();
            var servedFromHMRServer = hostname === 'localhost' ? new RegExp('^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):' + getPort()).test(href) : href.indexOf(hostname + ':' + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === 'js') {
        if (typeof document !== 'undefined') {
            let script = document.createElement('script');
            script.src = asset.url + '?t=' + Date.now();
            if (asset.outputFormat === 'esmodule') script.type = 'module';
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === 'function') {
            // Worker scripts
            if (asset.outputFormat === 'esmodule') return import(asset.url + '?t=' + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + '?t=' + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != 'undefined' && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === 'css') reloadCSS();
    else if (asset.type === 'js') {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        }
        // Always traverse to the parent bundle, even if we already replaced the asset in this bundle.
        // This is required in case modules are duplicated. We need to ensure all instances have the updated code.
        if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    checkedAssets = {};
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else if (a !== null) {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) {
            bundleNotFound = true;
            return true;
        }
        return hmrAcceptCheckOne(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return null;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    if (!cached) return true;
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
    return false;
}
function hmrDisposeQueue() {
    // Dispose all old assets.
    for(let i = 0; i < assetsToDispose.length; i++){
        let id = assetsToDispose[i][1];
        if (!disposedAssets[id]) {
            hmrDispose(assetsToDispose[i][0], id);
            disposedAssets[id] = true;
        }
    }
    assetsToDispose = [];
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        let assetsToAlsoAccept = [];
        cached.hot._acceptCallbacks.forEach(function(cb) {
            let additionalAssets = cb(function() {
                return getParents(module.bundle.root, id);
            });
            if (Array.isArray(additionalAssets) && additionalAssets.length) assetsToAlsoAccept.push(...additionalAssets);
        });
        if (assetsToAlsoAccept.length) {
            let handled = assetsToAlsoAccept.every(function(a) {
                return hmrAcceptCheck(a[0], a[1]);
            });
            if (!handled) return fullReload();
            hmrDisposeQueue();
        }
    }
}

},{}],"jDkOf":[function(require,module,exports,__globalThis) {
var _authFetchJs = require("./authFetch.js");
var _cartJs = require("./cart.js");
var _servicesJs = require("./Services.js");
var _cartStorageJs = require("./cart-storage.js");
document.addEventListener("DOMContentLoaded", ()=>{
    if (document.getElementById("productsGrid").children.length == 0) {
        const productsGrid = document.getElementById("productsGrid");
        // <div class="loading">در حال بارگذاری...</div>
        productsGrid.innerHTML = "";
        const div = document.createElement("div");
        div.id = "loading";
        div.classList.add("loading");
        div.textContent = "\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC...";
        productsGrid.appendChild(div);
    }
    const urlparams = new URLSearchParams(window.location.search);
    const urlparams2 = new URLSearchParams(window.location.href);
    const orderIds = urlparams2.get("orderIds");
    const payment = urlparams.get("payment");
    if (payment === "success") {
        (0, _cartStorageJs.clearCart)();
        window.history.replaceState({}, "", window.location.pathname);
    } else if (payment === "failed") {
        alert("\u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F \u06CC\u0627 \u062A\u0648\u0633\u0637 \u062F\u0631\u06AF\u0627\u0647 \u062A\u0623\u06CC\u06CC\u062F \u0646\u0634\u062F.");
        window.history.replaceState({}, "", window.location.pathname);
    }
    const loginBtn = document.getElementById("loginBtn");
    const registerBtn = document.getElementById("registerBtn");
    const logoutBtn = document.getElementById("logoutBtnnnn");
    const cartBtn = document.getElementById("cartBtn");
    const ticketBtn = document.getElementById("ticket");
    const closeLoginBtn = document.getElementById("closeLogin");
    const closeRegisterBtn = document.getElementById("closeReg");
    document.getElementById("loginPass").addEventListener("keydown", (event)=>{
        if (event.key === "Enter") {
            event.preventDefault();
            document.getElementById("doLogin").click();
        }
    });
    document.getElementById("regPass").addEventListener("keydown", (event)=>{
        if (event.key === "Enter") {
            event.preventDefault();
            document.getElementById("doRegister").click();
        }
    });
    closeLoginBtn.addEventListener("click", ()=>{
        document.getElementById("loginModal").classList.add("hidden");
        document.getElementById("loginEmail").value = "";
        document.getElementById("loginPass").value = "";
        clearFieldError("loginPass", "loginPassError");
    });
    closeRegisterBtn.addEventListener("click", ()=>{
        document.getElementById("registerModal").classList.add("hidden");
        document.getElementById("regName").value = "";
        document.getElementById("regEmail").value = "";
        document.getElementById("regPass").value = "";
        clearFieldError("regPass", "regPassError");
    });
    main();
    document.getElementById("dashboard").addEventListener("click", (e)=>{
        e.preventDefault();
        passDashboard();
    });
    registerBtn.addEventListener("click", ()=>{
        signUp();
    });
    loginBtn.addEventListener("click", ()=>{
        login();
    });
    logoutBtn.addEventListener("click", ()=>{
        logOut();
    });
    cartBtn.addEventListener("click", ()=>{
        window.location.href = "cartOrder.html";
    });
    ticketBtn.addEventListener("click", (e)=>{
        e.preventDefault();
        const currentUser = JSON.parse(localStorage.getItem("user"));
        if (currentUser.role !== "admin") window.location.href = "my-ticket.html";
        else window.location.href = "admin-ticket.html";
    });
    if (window.location.hash === "#login") login();
    if (window.location.hash === "#register") signUp();
});
function getStoredCartQuantity() {
    return (0, _cartStorageJs.getCartQuantity)();
}
function updateHeaderAuthState(user) {
    const isLoggedIn = Boolean(user && localStorage.getItem("token"));
    document.getElementById("loginBtn").classList.toggle("hidden", isLoggedIn);
    document.getElementById("registerBtn").classList.toggle("hidden", isLoggedIn);
    document.getElementById("logoutBtnnnn").classList.toggle("hidden", !isLoggedIn);
    document.getElementById("dashboard").classList.toggle("hidden", !isLoggedIn);
    document.getElementById("ticket").classList.toggle("hidden", !isLoggedIn);
    document.getElementById("cartBtn").classList.remove("hidden");
    document.getElementById("cartCount").textContent = new Intl.NumberFormat("fa-IR").format(getStoredCartQuantity());
    if (isLoggedIn) (0, _servicesJs.checkRoleforCreateproduct)(user);
    else document.getElementById("newProduct").classList.add("hidden");
}
let catalogLoadSequence = 0;
function renderCatalogState(message, type = "empty", retry = false) {
    const productsGrid = document.getElementById("productsGrid");
    if (!productsGrid) return;
    const state = document.createElement("section");
    state.className = `catalog-state catalog-state--${type}`;
    state.setAttribute("role", type === "error" ? "alert" : "status");
    const text = document.createElement("p");
    text.textContent = message;
    state.appendChild(text);
    if (retry) {
        const retryButton = document.createElement("button");
        retryButton.type = "button";
        retryButton.className = "catalog-retry-btn";
        retryButton.textContent = "\u062A\u0644\u0627\u0634 \u062F\u0648\u0628\u0627\u0631\u0647";
        retryButton.addEventListener("click", ()=>{
            let currentUser = null;
            try {
                currentUser = JSON.parse(localStorage.getItem("user") || "null");
            } catch  {
                currentUser = null;
            }
            loadProducts(currentUser);
        });
        state.appendChild(retryButton);
    }
    productsGrid.replaceChildren(state);
}
async function loadProducts(user) {
    const productsGrid = document.getElementById("productsGrid");
    if (!productsGrid) return;
    const requestId = ++catalogLoadSequence;
    productsGrid.setAttribute("aria-busy", "true");
    renderCatalogState("\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0645\u062D\u0635\u0648\u0644\u0627\u062A...", "loading");
    try {
        const response = await (0, _authFetchJs.authFetch)("http://127.0.0.1:8080/product/products", {
            method: "GET"
        });
        if (!response.ok) throw new Error("\u062F\u0631\u06CC\u0627\u0641\u062A \u0645\u062D\u0635\u0648\u0644\u0627\u062A \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F.");
        const products = await response.json();
        if (requestId !== catalogLoadSequence) return;
        if (!Array.isArray(products)) throw new Error("\u067E\u0627\u0633\u062E \u0633\u0631\u0648\u0631 \u0628\u0631\u0627\u06CC \u0641\u0647\u0631\u0633\u062A \u0645\u062D\u0635\u0648\u0644\u0627\u062A \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A.");
        const availableProducts = products.filter((product)=>product && typeof product === "object");
        productsGrid.replaceChildren();
        if (availableProducts.length === 0) {
            renderCatalogState("\u062F\u0631 \u062D\u0627\u0644 \u062D\u0627\u0636\u0631 \u0645\u062D\u0635\u0648\u0644 \u0641\u0639\u0627\u0644\u06CC \u0628\u0631\u0627\u06CC \u0646\u0645\u0627\u06CC\u0634 \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F.", "empty");
            return;
        }
        availableProducts.forEach((product)=>{
            if (user && user.role === "admin") (0, _cartJs.createProductAdmin)(product);
            else (0, _cartJs.createProduct)(product);
        });
    } catch (error) {
        if (requestId === catalogLoadSequence) {
            console.error("\u062E\u0637\u0627 \u062F\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A \u0641\u0647\u0631\u0633\u062A \u0645\u062D\u0635\u0648\u0644\u0627\u062A:", error);
            renderCatalogState("\u062F\u0631\u06CC\u0627\u0641\u062A \u0645\u062D\u0635\u0648\u0644\u0627\u062A \u0628\u0627 \u0645\u0634\u06A9\u0644 \u0645\u0648\u0627\u062C\u0647 \u0634\u062F. \u0627\u062A\u0635\u0627\u0644 \u0627\u06CC\u0646\u062A\u0631\u0646\u062A \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u0648 \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.", "error", true);
        }
    } finally{
        if (requestId === catalogLoadSequence) productsGrid.setAttribute("aria-busy", "false");
    }
}
function main() {
    let currentUser = null;
    try {
        currentUser = JSON.parse(localStorage.getItem("user") || "null");
    } catch  {
        currentUser = null;
    }
    updateHeaderAuthState(currentUser);
    loadProducts(currentUser);
}
function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    if (!input || !error) return;
    error.textContent = message;
    error.classList.toggle("hidden", !message);
    input.setAttribute("aria-invalid", message ? "true" : "false");
}
function clearFieldError(inputId, errorId) {
    setFieldError(inputId, errorId, "");
}
function getPasswordValidationError(password) {
    if (!password) return "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.";
    if (password.length < 8) return "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0628\u0627\u06CC\u062F \u062D\u062F\u0627\u0642\u0644 \u06F8 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F.";
    return "";
}
function getSignupPasswordError(data) {
    const validationError = Array.isArray(data.errors) ? data.errors.find((item)=>item.path === "password" || item.param === "password") : null;
    if (validationError) return "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0628\u0627\u06CC\u062F \u062D\u062F\u0627\u0642\u0644 \u06F8 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F.";
    return data.error && /password/i.test(data.error) ? "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0628\u0627\u06CC\u062F \u062D\u062F\u0627\u0642\u0644 \u06F8 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F." : "\u062B\u0628\u062A\u200C\u0646\u0627\u0645 \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F. \u0644\u0637\u0641\u0627\u064B \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0648\u0627\u0631\u062F\u0634\u062F\u0647 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F.";
}
function signUp() {
    document.getElementById("registerModal").classList.remove("hidden");
    const btnSignup = document.getElementById("doRegister");
    const passwordInput = document.getElementById("regPass");
    clearFieldError("regPass", "regPassError");
    passwordInput.oninput = ()=>{
        const password = passwordInput.value;
        if (!password) {
            clearFieldError("regPass", "regPassError");
            return;
        }
        setFieldError("regPass", "regPassError", getPasswordValidationError(password));
    };
    btnSignup.onclick = async ()=>{
        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = passwordInput.value;
        const passwordError = getPasswordValidationError(password);
        if (passwordError) {
            setFieldError("regPass", "regPassError", passwordError);
            passwordInput.focus();
            return;
        }
        clearFieldError("regPass", "regPassError");
        try {
            const response = await (0, _authFetchJs.authFetch)("http://127.0.0.1:8080/auth/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            });
            const data = await response.json();
            if (!response.ok || data.message !== "ok") {
                setFieldError("regPass", "regPassError", getSignupPasswordError(data));
                return;
            }
            document.getElementById("regName").value = "";
            document.getElementById("regEmail").value = "";
            passwordInput.value = "";
            passwordInput.setAttribute("aria-invalid", "false");
            clearFieldError("regPass", "regPassError");
            document.getElementById("registerModal").classList.add("hidden");
            document.getElementById("loginModal").classList.remove("hidden");
            login();
        } catch (error) {
            setFieldError("regPass", "regPassError", "\u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0633\u0631\u0648\u0631 \u0628\u0631\u0642\u0631\u0627\u0631 \u0646\u0634\u062F. \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.");
        }
    };
}
function login() {
    document.getElementById("loginModal").classList.remove("hidden");
    const btnLogin = document.getElementById("doLogin");
    const passwordInput = document.getElementById("loginPass");
    clearFieldError("loginPass", "loginPassError");
    passwordInput.oninput = ()=>{
        if (passwordInput.value) clearFieldError("loginPass", "loginPassError");
    };
    btnLogin.onclick = async ()=>{
        const email = document.getElementById("loginEmail").value.trim();
        const password = passwordInput.value;
        if (!password) {
            setFieldError("loginPass", "loginPassError", "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.");
            passwordInput.focus();
            return;
        }
        clearFieldError("loginPass", "loginPassError");
        let data;
        try {
            const response = await (0, _authFetchJs.authFetch)("http://127.0.0.1:8080/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });
            data = await response.json();
            if (!response.ok || data.message !== "ok") {
                setFieldError("loginPass", "loginPassError", response.status === 401 ? "\u0627\u06CC\u0645\u06CC\u0644 \u06CC\u0627 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0627\u0634\u062A\u0628\u0627\u0647 \u0627\u0633\u062A." : "\u0648\u0631\u0648\u062F \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F. \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0648\u0627\u0631\u062F\u0634\u062F\u0647 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F.");
                return;
            }
        } catch (error) {
            setFieldError("loginPass", "loginPassError", "\u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0633\u0631\u0648\u0631 \u0628\u0631\u0642\u0631\u0627\u0631 \u0646\u0634\u062F. \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.");
            return;
        }
        document.getElementById("loginEmail").value = "";
        passwordInput.value = "";
        passwordInput.setAttribute("aria-invalid", "false");
        clearFieldError("loginPass", "loginPassError");
        document.getElementById("loginModal").classList.add("hidden");
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", JSON.stringify(data.token));
        updateHeaderAuthState(data.user);
        await loadProducts(data.user);
    };
}
function logOut() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    updateHeaderAuthState(null);
    loadProducts(null);
}
function passDashboard() {
    if (window.orderIds) window.location.href = `dashboard.html?orderIds=${window.orderIds}`;
    else window.location.href = `dashboard.html`;
}

},{"./authFetch.js":"4DFrK","./cart.js":"dK1xm","./Services.js":"ln0YA","./cart-storage.js":"4uCFz"}],"4DFrK":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "authFetch", ()=>authFetch);
const inFlightRequests = new Map();
const recentKeys = new Map();
const KEY_LIFETIME_MS = 120000;
function getRequestBodySignature(body) {
    if (body === undefined || body === null) return "";
    if (typeof FormData !== "undefined" && body instanceof FormData) {
        const entries = Array.from(body.entries()).map(([name, value])=>{
            if (value && typeof value === "object" && "name" in value && "size" in value) return [
                name,
                value.name,
                value.size,
                value.type,
                value.lastModified
            ];
            return [
                name,
                String(value)
            ];
        });
        entries.sort((a, b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)));
        return JSON.stringify(entries);
    }
    if (typeof URLSearchParams !== "undefined" && body instanceof URLSearchParams) return body.toString();
    if (typeof body === "string") return body;
    try {
        return JSON.stringify(body);
    } catch (_) {
        return String(body);
    }
}
function getActionButton() {
    const active = document.activeElement;
    if (!active) return null;
    if (active.matches("button, input[type='submit'], input[type='button']")) return active;
    const form = active.closest && active.closest("form");
    return form ? form.querySelector("button[type='submit'], button:not([type]), input[type='submit']") : null;
}
function lockActionButton(button) {
    if (!button || button.disabled) return ()=>{};
    const originalText = button.textContent;
    button.disabled = true;
    if (button.textContent.trim()) button.textContent = "\u062F\u0631 \u062D\u0627\u0644 \u067E\u0631\u062F\u0627\u0632\u0634...";
    return ()=>{
        if (!button.isConnected) return;
        button.disabled = false;
        button.textContent = originalText;
    };
}
async function authFetch(input, init = {}) {
    const isRequest = typeof Request !== "undefined" && input instanceof Request;
    const headers = new Headers(init.headers || (isRequest ? input.headers : undefined));
    let token = localStorage.getItem("token");
    if (token) {
        try {
            token = JSON.parse(token);
        } catch (_) {}
        if (typeof token === "string" && token) headers.set("Authorization", `Bearer ${token}`);
    }
    const method = String(init.method || (isRequest ? input.method : "GET")).toUpperCase();
    const url = typeof input === "string" ? input : input.url;
    const body = init.body;
    const signature = JSON.stringify([
        method,
        url,
        getRequestBodySignature(body)
    ]);
    const existing = inFlightRequests.get(signature);
    if (existing) return existing.then((response)=>response.clone());
    const isSafeMethod = [
        "GET",
        "HEAD",
        "OPTIONS"
    ].includes(method);
    if (!isSafeMethod) {
        let cached = recentKeys.get(signature);
        if (!cached || cached.expiresAt <= Date.now()) {
            const key = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
            cached = {
                key,
                expiresAt: Date.now() + KEY_LIFETIME_MS
            };
            recentKeys.set(signature, cached);
        }
        headers.set("Idempotency-Key", cached.key);
    }
    const releaseButton = lockActionButton(getActionButton());
    const request = fetch(input, {
        ...init,
        method,
        headers
    }).finally(()=>{
        releaseButton();
        inFlightRequests.delete(signature);
    });
    inFlightRequests.set(signature, request);
    return request.then((response)=>response.clone());
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"jnFvT":[function(require,module,exports,__globalThis) {
exports.interopDefault = function(a) {
    return a && a.__esModule ? a : {
        default: a
    };
};
exports.defineInteropFlag = function(a) {
    Object.defineProperty(a, '__esModule', {
        value: true
    });
};
exports.exportAll = function(source, dest) {
    Object.keys(source).forEach(function(key) {
        if (key === 'default' || key === '__esModule' || Object.prototype.hasOwnProperty.call(dest, key)) return;
        Object.defineProperty(dest, key, {
            enumerable: true,
            get: function() {
                return source[key];
            }
        });
    });
    return dest;
};
exports.export = function(dest, destName, get) {
    Object.defineProperty(dest, destName, {
        enumerable: true,
        get: get
    });
};

},{}],"dK1xm":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "createProduct", ()=>createProduct);
parcelHelpers.export(exports, "createProductAdmin", ()=>createProductAdmin);
parcelHelpers.export(exports, "updateCartCount", ()=>updateCartCount);
var _authFetchJs = require("./authFetch.js");
var _priceFormatJs = require("./price-format.js");
var _cartStorageJs = require("./cart-storage.js");
let pendingProductDeletion = null;
let productDeletionInProgress = false;
function ensureProductDeleteModal() {
    const modal = document.getElementById("productDeleteModal");
    if (!modal || typeof modal.showModal !== "function") return null;
    if (modal.dataset.eventsBound !== "true") {
        const closeButton = modal.querySelector(".modal-close");
        const cancelButton = document.getElementById("productDeleteModalCancel");
        const confirmButton = document.getElementById("productDeleteModalConfirm");
        closeButton.addEventListener("click", closeProductDeleteModal);
        cancelButton.addEventListener("click", closeProductDeleteModal);
        confirmButton.addEventListener("click", confirmProductDeletion);
        modal.addEventListener("click", (event)=>{
            if (event.target === modal && !productDeletionInProgress) closeProductDeleteModal();
        });
        modal.addEventListener("cancel", (event)=>{
            if (productDeletionInProgress) event.preventDefault();
        });
        modal.addEventListener("close", ()=>{
            if (!productDeletionInProgress) pendingProductDeletion = null;
        });
        modal.dataset.eventsBound = "true";
    }
    return modal;
}
function openProductDeleteModal(product) {
    const modal = ensureProductDeleteModal();
    if (!modal) {
        alert("\u067E\u0646\u062C\u0631\u0647 \u062A\u0623\u06CC\u06CC\u062F \u062D\u0630\u0641 \u062F\u0631 \u0627\u06CC\u0646 \u0635\u0641\u062D\u0647 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A. \u0635\u0641\u062D\u0647 \u0631\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u06A9\u0646\u06CC\u062F.");
        return;
    }
    pendingProductDeletion = product;
    productDeletionInProgress = false;
    document.getElementById("productDeleteModalName").textContent = product.title;
    document.getElementById("productDeleteModalError").textContent = "";
    const confirmButton = document.getElementById("productDeleteModalConfirm");
    const cancelButton = document.getElementById("productDeleteModalCancel");
    const closeButton = modal.querySelector(".modal-close");
    confirmButton.disabled = false;
    confirmButton.textContent = "\u0628\u0644\u0647\u060C \u062D\u0630\u0641 \u0634\u0648\u062F";
    cancelButton.disabled = false;
    closeButton.disabled = false;
    if (!modal.open) modal.showModal();
}
function closeProductDeleteModal() {
    if (productDeletionInProgress) return;
    const modal = document.getElementById("productDeleteModal");
    pendingProductDeletion = null;
    if (modal?.open) modal.close();
}
async function confirmProductDeletion() {
    if (!pendingProductDeletion || productDeletionInProgress) return;
    productDeletionInProgress = true;
    const productId = pendingProductDeletion.id;
    const confirmButton = document.getElementById("productDeleteModalConfirm");
    const cancelButton = document.getElementById("productDeleteModalCancel");
    const closeButton = document.querySelector("#productDeleteModal .modal-close");
    const error = document.getElementById("productDeleteModalError");
    confirmButton.disabled = true;
    cancelButton.disabled = true;
    closeButton.disabled = true;
    confirmButton.textContent = "\u062F\u0631 \u062D\u0627\u0644 \u062D\u0630\u0641...";
    error.textContent = "";
    try {
        const response = await (0, _authFetchJs.authFetch)(`http://127.0.0.1:8080/product/delete-product/${encodeURIComponent(productId)}`, {
            method: "DELETE"
        });
        const result = await response.json().catch(()=>({}));
        if (!response.ok || result.message !== "ok") throw new Error(result.message || "\u062D\u0630\u0641 \u0645\u062D\u0635\u0648\u0644 \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F. \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.");
        productDeletionInProgress = false;
        pendingProductDeletion = null;
        const modal = document.getElementById("productDeleteModal");
        if (modal?.open) modal.close();
        await refreshHomepageProducts();
    } catch (deleteError) {
        error.textContent = deleteError.message || "\u062E\u0637\u0627\u06CC\u06CC \u0647\u0646\u06AF\u0627\u0645 \u062D\u0630\u0641 \u0645\u062D\u0635\u0648\u0644 \u0631\u062E \u062F\u0627\u062F.";
        productDeletionInProgress = false;
        confirmButton.disabled = false;
        cancelButton.disabled = false;
        closeButton.disabled = false;
        confirmButton.textContent = "\u0628\u0644\u0647\u060C \u062D\u0630\u0641 \u0634\u0648\u062F";
    }
}
async function refreshHomepageProducts() {
    const productsGrid = document.getElementById("productsGrid");
    if (!productsGrid) return;
    try {
        const response = await (0, _authFetchJs.authFetch)("http://127.0.0.1:8080/product/products", {
            method: "GET"
        });
        if (!response.ok) throw new Error("\u062F\u0631\u06CC\u0627\u0641\u062A \u062F\u0648\u0628\u0627\u0631\u0647 \u0645\u062D\u0635\u0648\u0644\u0627\u062A \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F.");
        const products = await response.json();
        productsGrid.innerHTML = "";
        const currentUser = JSON.parse(localStorage.getItem("user"));
        products.forEach((product)=>{
            if (currentUser?.role === "admin") createProductAdmin(product);
            else createProduct(product);
        });
    } catch (error) {
        console.error("\u062E\u0637\u0627 \u062F\u0631 \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0641\u0647\u0631\u0633\u062A \u0645\u062D\u0635\u0648\u0644\u0627\u062A:", error);
    }
}
function createProduct(data) {
    const productsGrid = document.getElementById("productsGrid");
    const loading = productsGrid.querySelector(".loading");
    if (loading) loading.remove();
    //create Element
    const divproductsGrid = document.createElement("div");
    const product_card = document.createElement("div");
    const product_price = document.createElement("div");
    const h3 = document.createElement("h3");
    const p = document.createElement("p");
    const buttonDetail = document.createElement("button");
    const buttonEdit = document.createElement("button");
    const buttonDelete = document.createElement("button");
    const buttonBuy = document.createElement("button");
    // Add Id
    divproductsGrid.id = "productsGridd";
    buttonBuy.id = "buttonBuy";
    // Add Class
    buttonDetail.classList.add("buy-btn");
    buttonBuy.classList.add("pay-btn");
    buttonBuy.style.padding = "8px";
    buttonBuy.style.fontSize = "15px";
    buttonEdit.classList.add("edit-btn");
    buttonDelete.classList.add("delete-btn");
    divproductsGrid.classList.add("products-grid");
    product_card.classList.add("product-card");
    product_price.classList.add("product-price");
    h3.classList.add("product-title");
    p.classList.add("product-description");
    // Add Value
    h3.textContent = data.title;
    p.textContent = data.description;
    (0, _priceFormatJs.renderPrice)(product_price, data.price, "price-display--card");
    buttonDetail.textContent = "\u062C\u0632\u0650\u06CC\u06CC\u0627\u062A";
    buttonBuy.textContent = "\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0633\u0628\u062F\u062E\u0631\u06CC\u062F";
    buttonEdit.textContent = "\u0648\u06CC\u0631\u0627\u06CC\u0634";
    buttonDelete.textContent = "\u062D\u0630\u0641";
    buttonDelete.type = "button";
    //Add Event
    buttonDetail.addEventListener("click", ()=>{
        window.location.href = `product.html?id=${data.id}`;
    });
    buttonEdit.addEventListener("click", ()=>{
        window.location.href = `edit-product.html?id=${data.id}`;
    });
    buttonDelete.addEventListener("click", ()=>{
        openProductDeleteModal(data);
    });
    buttonBuy.addEventListener("click", ()=>{
        (0, _cartStorageJs.addCartItem)(data);
        updateCartCount();
    });
    // Append Child
    product_card.appendChild(h3);
    product_card.appendChild(p);
    product_card.appendChild(product_price);
    product_card.appendChild(buttonDetail);
    product_card.appendChild(buttonBuy);
    divproductsGrid.appendChild(product_card);
    productsGrid.appendChild(divproductsGrid);
}
function createProductAdmin(data) {
    const productsGrid = document.getElementById("productsGrid");
    const loading = productsGrid.querySelector(".loading");
    if (loading) loading.remove();
    //create Element
    const divproductsGrid = document.createElement("div");
    const product_card = document.createElement("div");
    const product_price = document.createElement("div");
    const h3 = document.createElement("h3");
    const p = document.createElement("p");
    const buttonDetail = document.createElement("button");
    const buttonEdit = document.createElement("button");
    const buttonDelete = document.createElement("button");
    const buttonBuy = document.createElement("button");
    // Add Id
    divproductsGrid.id = "productsGridd";
    buttonBuy.id = "buttonBuy";
    // Add Class
    buttonDetail.classList.add("buy-btn");
    buttonBuy.classList.add("pay-btn");
    buttonBuy.style.padding = "8px";
    buttonBuy.style.fontSize = "15px";
    buttonEdit.classList.add("edit-btn");
    buttonDelete.classList.add("delete-btn");
    divproductsGrid.classList.add("products-grid");
    product_card.classList.add("product-card");
    product_price.classList.add("product-price");
    h3.classList.add("product-title");
    p.classList.add("product-description");
    // Add Value
    h3.textContent = data.title;
    p.textContent = data.description;
    (0, _priceFormatJs.renderPrice)(product_price, data.price, "price-display--card");
    buttonDetail.textContent = "\u062C\u0632\u0650\u06CC\u06CC\u0627\u062A";
    buttonBuy.textContent = "\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0633\u0628\u062F\u062E\u0631\u06CC\u062F";
    buttonEdit.textContent = "\u0648\u06CC\u0631\u0627\u06CC\u0634";
    buttonDelete.textContent = "\u062D\u0630\u0641";
    buttonDelete.type = "button";
    //Add Event
    buttonDetail.addEventListener("click", ()=>{
        window.location.href = `product.html?id=${data.id}`;
    });
    buttonEdit.addEventListener("click", ()=>{
        window.location.href = `edit-product.html?id=${data.id}`;
    });
    buttonDelete.addEventListener("click", ()=>{
        openProductDeleteModal(data);
    });
    buttonBuy.addEventListener("click", ()=>{
        (0, _cartStorageJs.addCartItem)(data);
        updateCartCount();
    });
    // Append Child
    product_card.appendChild(h3);
    product_card.appendChild(p);
    product_card.appendChild(product_price);
    product_card.appendChild(buttonDetail);
    product_card.appendChild(buttonBuy);
    product_card.appendChild(buttonEdit);
    product_card.appendChild(buttonDelete);
    divproductsGrid.appendChild(product_card);
    productsGrid.appendChild(divproductsGrid);
}
function updateCartCount() {
    const quantity = (0, _cartStorageJs.getCartQuantity)();
    const count = document.getElementById("cartCount");
    if (count) count.textContent = new Intl.NumberFormat("fa-IR").format(quantity);
    window.dispatchEvent(new Event("cartUpdated"));
    return quantity;
}

},{"./authFetch.js":"4DFrK","./price-format.js":"2vwQY","./cart-storage.js":"4uCFz","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"2vwQY":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "toPriceDigits", ()=>toPriceDigits);
parcelHelpers.export(exports, "formatPrice", ()=>formatPrice);
parcelHelpers.export(exports, "formatPriceInput", ()=>formatPriceInput);
parcelHelpers.export(exports, "renderPrice", ()=>renderPrice);
parcelHelpers.export(exports, "createPriceDisplay", ()=>createPriceDisplay);
function normalizeNumericValue(value) {
    return String(value ?? "").replace(/[۰-۹]/g, (digit)=>String("\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9".indexOf(digit))).replace(/[٠-٩]/g, (digit)=>String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(digit))).replace(/[٬,]/g, "").trim();
}
function toPriceDigits(value) {
    return normalizeNumericValue(value).replace(/\D/g, "");
}
function formatPrice(value) {
    const normalized = normalizeNumericValue(value);
    const amount = Number(normalized);
    if (!normalized || !Number.isFinite(amount)) return "\u0646\u0627\u0645\u0634\u062E\u0635";
    return new Intl.NumberFormat("fa-IR", {
        maximumFractionDigits: 0
    }).format(amount) + " \u062A\u0648\u0645\u0627\u0646";
}
function formatPriceInput(input) {
    if (!input) return;
    const oldValue = input.value;
    const oldCursor = input.selectionStart ?? oldValue.length;
    const digitsBeforeCursor = toPriceDigits(oldValue.slice(0, oldCursor)).length;
    const digits = toPriceDigits(oldValue);
    const formatted = digits ? new Intl.NumberFormat("fa-IR", {
        maximumFractionDigits: 0
    }).format(Number(digits)) : "";
    input.value = formatted;
    let nextCursor = 0;
    let countedDigits = 0;
    while(nextCursor < formatted.length && countedDigits < digitsBeforeCursor){
        if (/[۰-۹0-9]/.test(formatted[nextCursor])) countedDigits += 1;
        nextCursor += 1;
    }
    input.setSelectionRange(nextCursor, nextCursor);
}
function renderPrice(container, value, extraClassNames = "") {
    if (!container) return null;
    container.classList.add("price-display");
    String(extraClassNames).split(/\s+/).filter(Boolean).forEach((className)=>container.classList.add(className));
    const formatted = formatPrice(value);
    const hasUnit = formatted.endsWith(" \u062A\u0648\u0645\u0627\u0646");
    const numberText = hasUnit ? formatted.slice(0, -6) : formatted;
    const valueElement = document.createElement("span");
    const unitElement = document.createElement("span");
    valueElement.className = "price-display-value";
    valueElement.textContent = numberText;
    unitElement.className = "price-display-unit";
    unitElement.textContent = hasUnit ? "\u062A\u0648\u0645\u0627\u0646" : "";
    unitElement.hidden = !hasUnit;
    container.replaceChildren(valueElement, unitElement);
    container.setAttribute("aria-label", formatted);
    return container;
}
function createPriceDisplay(value, extraClassNames = "") {
    const container = document.createElement("span");
    return renderPrice(container, value, extraClassNames);
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"4uCFz":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "getCurrentCartStorageKey", ()=>getCurrentCartStorageKey);
parcelHelpers.export(exports, "readCart", ()=>readCart);
parcelHelpers.export(exports, "writeCart", ()=>writeCart);
parcelHelpers.export(exports, "addCartItem", ()=>addCartItem);
parcelHelpers.export(exports, "mergeGuestCartIntoCurrentUser", ()=>mergeGuestCartIntoCurrentUser);
parcelHelpers.export(exports, "clearCart", ()=>clearCart);
parcelHelpers.export(exports, "getCartQuantity", ()=>getCartQuantity);
const LEGACY_CART_KEY = "order";
const GUEST_CART_KEY = "order_guest";
const USER_CART_KEY_PREFIX = "order_user_";
let legacyMigrationChecked = false;
function readStoredUser() {
    try {
        const user = JSON.parse(localStorage.getItem("user") || "null");
        return user && typeof user === "object" && !Array.isArray(user) ? user : null;
    } catch  {
        return null;
    }
}
function getAuthenticatedUserId() {
    if (!localStorage.getItem("token")) return null;
    const user = readStoredUser();
    if (!user || typeof user.id !== "string" && typeof user.id !== "number") return null;
    const userId = String(user.id).trim();
    return userId || null;
}
function getUserCartKey(userId) {
    return USER_CART_KEY_PREFIX + encodeURIComponent(String(userId));
}
function parseOrders(rawValue) {
    if (!rawValue) return [];
    try {
        const orders = JSON.parse(rawValue);
        return Array.isArray(orders) ? orders.filter((item)=>item && typeof item === "object" && !Array.isArray(item)) : [];
    } catch  {
        return [];
    }
}
function normalizeQuantity(value) {
    const quantity = Number(value);
    return Number.isSafeInteger(quantity) && quantity > 0 ? quantity : 1;
}
function mergeOrderLists(primaryOrders, additionalOrders) {
    const merged = [];
    const indexesById = new Map();
    for (const item of [
        ...primaryOrders,
        ...additionalOrders
    ]){
        if (!item || typeof item !== "object" || Array.isArray(item)) continue;
        const itemId = item.id === undefined || item.id === null ? null : String(item.id);
        const quantity = normalizeQuantity(item.quantity);
        if (itemId === null || !itemId.trim()) {
            merged.push({
                ...item,
                quantity
            });
            continue;
        }
        const existingIndex = indexesById.get(itemId);
        if (existingIndex === undefined) {
            indexesById.set(itemId, merged.length);
            merged.push({
                ...item,
                quantity
            });
            continue;
        }
        const existing = merged[existingIndex];
        const combinedQuantity = normalizeQuantity(existing.quantity) + quantity;
        merged[existingIndex] = {
            ...existing,
            ...item,
            quantity: combinedQuantity
        };
    }
    return merged;
}
function migrateLegacyCart() {
    if (legacyMigrationChecked) return;
    legacyMigrationChecked = true;
    const legacyValue = localStorage.getItem(LEGACY_CART_KEY);
    if (legacyValue === null) return;
    const userId = getAuthenticatedUserId();
    if (userId !== null) {
        const accountCartKey = getUserCartKey(userId);
        const currentOrders = parseOrders(localStorage.getItem(accountCartKey));
        const legacyOrders = parseOrders(legacyValue);
        const migratedOrders = mergeOrderLists(currentOrders, legacyOrders);
        if (migratedOrders.length > 0 || localStorage.getItem(accountCartKey) !== null) localStorage.setItem(accountCartKey, JSON.stringify(migratedOrders));
    }
    localStorage.removeItem(LEGACY_CART_KEY);
    localStorage.removeItem("total");
}
function getCurrentCartStorageKey() {
    const userId = getAuthenticatedUserId();
    return userId === null ? GUEST_CART_KEY : getUserCartKey(userId);
}
function readCart() {
    migrateLegacyCart();
    return parseOrders(localStorage.getItem(getCurrentCartStorageKey()));
}
function writeCart(orders) {
    migrateLegacyCart();
    localStorage.setItem(getCurrentCartStorageKey(), JSON.stringify(Array.isArray(orders) ? orders : []));
    window.dispatchEvent(new Event("cartUpdated"));
}
function addCartItem(product) {
    if (!product || typeof product !== "object" || product.id === undefined || product.id === null) return readCart();
    const orders = readCart();
    const existingIndex = orders.findIndex((item)=>String(item.id) === String(product.id));
    if (existingIndex >= 0) {
        const currentQuantity = normalizeQuantity(orders[existingIndex].quantity);
        orders[existingIndex] = {
            ...orders[existingIndex],
            ...product,
            quantity: Math.min(Number.MAX_SAFE_INTEGER, currentQuantity + 1)
        };
    } else orders.push({
        ...product,
        quantity: 1
    });
    writeCart(orders);
    return orders;
}
function mergeGuestCartIntoCurrentUser() {
    migrateLegacyCart();
    const userId = getAuthenticatedUserId();
    if (userId === null) return readCart();
    const accountCartKey = getUserCartKey(userId);
    const accountOrders = parseOrders(localStorage.getItem(accountCartKey));
    const guestOrders = parseOrders(localStorage.getItem(GUEST_CART_KEY));
    if (guestOrders.length === 0) return accountOrders;
    const mergedOrders = mergeOrderLists(accountOrders, guestOrders);
    localStorage.setItem(accountCartKey, JSON.stringify(mergedOrders));
    localStorage.removeItem(GUEST_CART_KEY);
    window.dispatchEvent(new Event("cartUpdated"));
    return mergedOrders;
}
function clearCart() {
    migrateLegacyCart();
    localStorage.removeItem(getCurrentCartStorageKey());
    localStorage.removeItem("total");
    window.dispatchEvent(new Event("cartUpdated"));
}
function getCartQuantity() {
    return readCart().reduce((total, item)=>total + normalizeQuantity(item && item.quantity), 0);
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"ln0YA":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "checkLoading", ()=>checkLoading);
parcelHelpers.export(exports, "checkRoleforCreateproduct", ()=>checkRoleforCreateproduct);
function checkLoading() {
    const productsGrid = document.getElementById("productsGrid");
    // <div class="loading">در حال بارگذاری...</div>
    const loading = productsGrid.querySelector(".loading");
    if (!loading) {
        productsGrid.innerHTML = "";
        const div = document.createElement("div");
        div.id = "loading";
        div.classList.add("loading");
        div.textContent = "\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC...";
        productsGrid.appendChild(div);
    }
}
function checkRoleforCreateproduct(user) {
    if (user.role === "admin") document.getElementById("newProduct").classList.remove("hidden");
    else document.getElementById("newProduct").classList.add("hidden");
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}]},["cCbRT","jDkOf"], "jDkOf", "parcelRequire94c2", {})

//# sourceMappingURL=front-digitalMarketPlace.e8f71c55.js.map
