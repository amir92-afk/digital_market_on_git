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
})({"2542G":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "6f829d944c67473e";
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

},{}],"hFcl5":[function(require,module,exports,__globalThis) {
var _authFetchJs = require("./authFetch.js");
var _priceFormatJs = require("./price-format.js");
var _cartStorageJs = require("./cart-storage.js");
let paymentInProgress = false;
document.addEventListener("DOMContentLoaded", ()=>{
    renderCheckout();
    setupAuthenticationModal();
    window.addEventListener("authStateChanged", renderCheckout);
    document.getElementById("finalPayBtn").addEventListener("click", handleFinalPayment);
});
function readStoredOrders() {
    return (0, _cartStorageJs.readCart)();
}
function readStoredUser() {
    try {
        const user = JSON.parse(localStorage.getItem("user") || "null");
        return user && typeof user === "object" && !Array.isArray(user) ? user : null;
    } catch  {
        return null;
    }
}
function readStoredToken() {
    const storedToken = localStorage.getItem("token");
    if (!storedToken) return "";
    try {
        const parsedToken = JSON.parse(storedToken);
        return typeof parsedToken === "string" ? parsedToken : "";
    } catch  {
        return storedToken;
    }
}
function hasAuthenticatedSession() {
    const user = readStoredUser();
    const token = readStoredToken();
    return Boolean(user && user.id && token);
}
function renderCheckout() {
    const orders = readStoredOrders();
    const payableAmount = document.getElementById("payableAmount");
    const totalAmount = document.getElementById("totalAmount");
    const cartItemsList = document.getElementById("cartItemsList");
    const payButton = document.getElementById("finalPayBtn");
    cartItemsList.replaceChildren();
    if (orders.length === 0) {
        (0, _priceFormatJs.renderPrice)(payableAmount, 0, "price-display--total");
        (0, _priceFormatJs.renderPrice)(totalAmount, 0, "price-display--total");
        payButton.disabled = true;
        showCheckoutMessage("\u0633\u0628\u062F \u062E\u0631\u06CC\u062F \u0634\u0645\u0627 \u062E\u0627\u0644\u06CC \u0627\u0633\u062A. \u0627\u0628\u062A\u062F\u0627 \u0645\u062D\u0635\u0648\u0644\u06CC \u0628\u0647 \u0633\u0628\u062F \u062E\u0631\u06CC\u062F \u0627\u0636\u0627\u0641\u0647 \u06A9\u0646\u06CC\u062F.", "error");
        return;
    }
    orders.forEach((item)=>{
        const row = document.createElement("div");
        const title = document.createElement("span");
        const details = document.createElement("span");
        const unitPrice = (0, _priceFormatJs.createPriceDisplay)(item.price, "price-display--compact");
        const quantity = Math.max(1, Number(item.quantity) || 1);
        row.classList.add("checkout-item-row");
        title.classList.add("item-name");
        details.classList.add("checkout-item-details");
        title.textContent = item.title || "\u0645\u062D\u0635\u0648\u0644";
        details.textContent = `${new Intl.NumberFormat("fa-IR").format(quantity)} \u{639}\u{62F}\u{62F}`;
        row.append(title, details, unitPrice);
        cartItemsList.appendChild(row);
    });
    const total = calculateTotal(orders);
    localStorage.setItem("total", JSON.stringify(total));
    (0, _priceFormatJs.renderPrice)(payableAmount, total, "price-display--total");
    (0, _priceFormatJs.renderPrice)(totalAmount, total, "price-display--total");
    payButton.disabled = false;
}
function calculateTotal(orders) {
    return orders.reduce((total, item)=>{
        const price = Number(item.price);
        const quantity = Math.max(1, Number(item.quantity) || 1);
        if (!Number.isFinite(price) || !Number.isFinite(quantity)) return total;
        return total + Math.round(price * quantity);
    }, 0);
}
function showCheckoutMessage(message, type = "info") {
    const messageElement = document.getElementById("checkoutMessage");
    messageElement.textContent = message;
    messageElement.className = `checkout-page-message checkout-page-message--${type}`;
}
function showAuthError(elementId, message) {
    const element = document.getElementById(elementId);
    element.textContent = message;
    element.hidden = !message;
}
function showAuthNotice(message, type = "success") {
    const notice = document.getElementById("loginNotice");
    notice.textContent = message;
    notice.className = `checkout-auth-notice checkout-auth-notice--${type}`;
}
function openAuthenticationModal(view = "login", notice = "") {
    const modal = document.getElementById("loginModal");
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    showAuthenticationView(view);
    if (notice) showAuthNotice(notice, "info");
    else showAuthNotice("", "success");
    if (view === "login") document.getElementById("loginEmail").focus();
    else document.getElementById("registerName").focus();
}
function closeAuthenticationModal() {
    const modal = document.getElementById("loginModal");
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
    document.getElementById("finalPayBtn").focus();
}
function showAuthenticationView(view) {
    const loginPanel = document.getElementById("checkoutLoginPanel");
    const registerPanel = document.getElementById("checkoutRegisterPanel");
    const isLogin = view === "login";
    loginPanel.classList.toggle("hidden", !isLogin);
    registerPanel.classList.toggle("hidden", isLogin);
    showAuthError("loginError", "");
    showAuthError("registerError", "");
}
function setFormBusy(button, busy, busyText, defaultText) {
    button.disabled = busy;
    button.textContent = busy ? busyText : defaultText;
}
function setupAuthenticationModal() {
    const loginForm = document.getElementById("checkoutLoginForm");
    const registerForm = document.getElementById("checkoutRegisterForm");
    const modal = document.getElementById("loginModal");
    document.getElementById("showRegisterLink").addEventListener("click", ()=>{
        document.getElementById("registerName").value = "";
        document.getElementById("registerEmail").value = document.getElementById("loginEmail").value.trim();
        document.getElementById("registerPassword").value = "";
        showAuthenticationView("register");
        document.getElementById("registerName").focus();
    });
    document.getElementById("showLoginLink").addEventListener("click", ()=>{
        document.getElementById("loginEmail").value = document.getElementById("registerEmail").value.trim();
        showAuthenticationView("login");
        showAuthNotice("\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062B\u0628\u062A\u200C\u0646\u0627\u0645 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0631\u062F\u06CC\u062F\u061F \u062D\u0627\u0644\u0627 \u0628\u0627 \u062D\u0633\u0627\u0628 \u062E\u0648\u062F \u0648\u0627\u0631\u062F \u0634\u0648\u06CC\u062F.", "info");
        document.getElementById("loginPass").focus();
    });
    document.getElementById("closeLogin").addEventListener("click", closeAuthenticationModal);
    document.getElementById("closeRegister").addEventListener("click", closeAuthenticationModal);
    modal.addEventListener("click", (event)=>{
        if (event.target === modal) closeAuthenticationModal();
    });
    document.addEventListener("keydown", (event)=>{
        if (event.key === "Escape" && !modal.classList.contains("hidden")) closeAuthenticationModal();
    });
    loginForm.addEventListener("submit", async (event)=>{
        event.preventDefault();
        await submitLogin();
    });
    registerForm.addEventListener("submit", async (event)=>{
        event.preventDefault();
        await submitRegistration();
    });
}
async function submitLogin() {
    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPass");
    const button = document.getElementById("doLogin");
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    if (!emailInput.checkValidity()) {
        emailInput.reportValidity();
        return;
    }
    if (!password) {
        showAuthError("loginError", "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.");
        passwordInput.focus();
        return;
    }
    showAuthError("loginError", "");
    setFormBusy(button, true, "\u062F\u0631 \u062D\u0627\u0644 \u0648\u0631\u0648\u062F...", "\u0648\u0631\u0648\u062F \u0628\u0647 \u062D\u0633\u0627\u0628");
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
        const data = await response.json().catch(()=>({}));
        if (!response.ok || data.message !== "ok" || !data.user || !data.token) {
            showAuthError("loginError", response.status === 401 ? "\u0627\u06CC\u0645\u06CC\u0644 \u06CC\u0627 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0627\u0634\u062A\u0628\u0627\u0647 \u0627\u0633\u062A." : "\u0648\u0631\u0648\u062F \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F. \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0648\u0627\u0631\u062F\u0634\u062F\u0647 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F.");
            return;
        }
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", JSON.stringify(data.token));
        (0, _cartStorageJs.mergeGuestCartIntoCurrentUser)();
        passwordInput.value = "";
        closeAuthenticationModal();
        window.dispatchEvent(new Event("authStateChanged"));
        showCheckoutMessage("\u0648\u0631\u0648\u062F \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u0646\u062C\u0627\u0645 \u0634\u062F. \u0627\u06A9\u0646\u0648\u0646 \u0628\u0631\u0627\u06CC \u0627\u062F\u0627\u0645\u0647\u060C \u062F\u0648\u0628\u0627\u0631\u0647 \u0631\u0648\u06CC \xab\u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0647\u0627\u06CC\u06CC\xbb \u0628\u0632\u0646\u06CC\u062F.", "success");
    } catch (error) {
        showAuthError("loginError", "\u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0633\u0631\u0648\u0631 \u0628\u0631\u0642\u0631\u0627\u0631 \u0646\u0634\u062F. \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.");
    } finally{
        setFormBusy(button, false, "\u062F\u0631 \u062D\u0627\u0644 \u0648\u0631\u0648\u062F...", "\u0648\u0631\u0648\u062F \u0628\u0647 \u062D\u0633\u0627\u0628");
    }
}
async function submitRegistration() {
    const nameInput = document.getElementById("registerName");
    const emailInput = document.getElementById("registerEmail");
    const passwordInput = document.getElementById("registerPassword");
    const button = document.getElementById("doRegister");
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    if (name.length < 2) {
        showAuthError("registerError", "\u0646\u0627\u0645 \u0628\u0627\u06CC\u062F \u062D\u062F\u0627\u0642\u0644 \u06F2 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F.");
        nameInput.focus();
        return;
    }
    if (!emailInput.checkValidity()) {
        emailInput.reportValidity();
        return;
    }
    if (password.length < 8) {
        showAuthError("registerError", "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0628\u0627\u06CC\u062F \u062D\u062F\u0627\u0642\u0644 \u06F8 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631 \u0628\u0627\u0634\u062F.");
        passwordInput.focus();
        return;
    }
    showAuthError("registerError", "");
    setFormBusy(button, true, "\u062F\u0631 \u062D\u0627\u0644 \u062B\u0628\u062A\u200C\u0646\u0627\u0645...", "\u062B\u0628\u062A\u200C\u0646\u0627\u0645");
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
        const data = await response.json().catch(()=>({}));
        if (!response.ok || data.message !== "ok") {
            const message = response.status === 409 ? "\u0627\u06CC\u0646 \u0627\u06CC\u0645\u06CC\u0644 \u0642\u0628\u0644\u0627\u064B \u062B\u0628\u062A\u200C\u0646\u0627\u0645 \u0634\u062F\u0647 \u0627\u0633\u062A. \u0648\u0627\u0631\u062F \u062D\u0633\u0627\u0628 \u062E\u0648\u062F \u0634\u0648\u06CC\u062F." : response.status === 422 ? "\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062B\u0628\u062A\u200C\u0646\u0627\u0645 \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A. \u0646\u0627\u0645\u060C \u0627\u06CC\u0645\u06CC\u0644 \u0648 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F." : "\u062B\u0628\u062A\u200C\u0646\u0627\u0645 \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F. \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.";
            showAuthError("registerError", message);
            return;
        }
        document.getElementById("loginEmail").value = email;
        document.getElementById("loginPass").value = "";
        passwordInput.value = "";
        showAuthenticationView("login");
        showAuthNotice("\u062B\u0628\u062A\u200C\u0646\u0627\u0645 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u0646\u062C\u0627\u0645 \u0634\u062F. \u0627\u06A9\u0646\u0648\u0646 \u0628\u0627 \u0627\u06CC\u0645\u06CC\u0644 \u0648 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u062E\u0648\u062F \u0648\u0627\u0631\u062F \u0634\u0648\u06CC\u062F.", "success");
        document.getElementById("loginPass").focus();
    } catch (error) {
        showAuthError("registerError", "\u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0633\u0631\u0648\u0631 \u0628\u0631\u0642\u0631\u0627\u0631 \u0646\u0634\u062F. \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.");
    } finally{
        setFormBusy(button, false, "\u062F\u0631 \u062D\u0627\u0644 \u062B\u0628\u062A\u200C\u0646\u0627\u0645...", "\u062B\u0628\u062A\u200C\u0646\u0627\u0645");
    }
}
async function handleFinalPayment() {
    if (paymentInProgress) return;
    const orders = readStoredOrders();
    if (orders.length === 0) {
        showCheckoutMessage("\u0633\u0628\u062F \u062E\u0631\u06CC\u062F \u0634\u0645\u0627 \u062E\u0627\u0644\u06CC \u0627\u0633\u062A. \u0627\u0628\u062A\u062F\u0627 \u0645\u062D\u0635\u0648\u0644\u06CC \u0628\u0647 \u0633\u0628\u062F \u062E\u0631\u06CC\u062F \u0627\u0636\u0627\u0641\u0647 \u06A9\u0646\u06CC\u062F.", "error");
        return;
    }
    if (!hasAuthenticatedSession()) {
        openAuthenticationModal("login", "\u0628\u0631\u0627\u06CC \u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0647\u0627\u06CC\u06CC \u0627\u0628\u062A\u062F\u0627 \u0648\u0627\u0631\u062F \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC \u062E\u0648\u062F \u0634\u0648\u06CC\u062F.");
        return;
    }
    const total = calculateTotal(orders);
    if (!Number.isSafeInteger(total) || total <= 0) {
        showCheckoutMessage("\u0645\u0628\u0644\u063A \u0633\u0641\u0627\u0631\u0634 \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A. \u0633\u0628\u062F \u062E\u0631\u06CC\u062F \u0631\u0627 \u062F\u0648\u0628\u0627\u0631\u0647 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F.", "error");
        return;
    }
    const button = document.getElementById("finalPayBtn");
    paymentInProgress = true;
    button.disabled = true;
    const originalText = button.textContent;
    button.textContent = "\u062F\u0631 \u062D\u0627\u0644 \u0627\u0646\u062A\u0642\u0627\u0644 \u0628\u0647 \u062F\u0631\u06AF\u0627\u0647...";
    try {
        localStorage.setItem("total", JSON.stringify(total));
        const response = await (0, _authFetchJs.authFetch)("http://127.0.0.1:8080/product/payment", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                orders,
                total
            })
        });
        const data = await response.json().catch(()=>({}));
        if (response.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.dispatchEvent(new Event("authStateChanged"));
            openAuthenticationModal("login", "\u0646\u0634\u0633\u062A \u0648\u0631\u0648\u062F \u0634\u0645\u0627 \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A. \u062F\u0648\u0628\u0627\u0631\u0647 \u0648\u0627\u0631\u062F \u062D\u0633\u0627\u0628 \u0634\u0648\u06CC\u062F.");
            return;
        }
        if (!response.ok || !data.url) throw new Error(data.error || "\u0634\u0631\u0648\u0639 \u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F. \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.");
        window.location.href = data.url;
    } catch (error) {
        showCheckoutMessage(error.message || "\u062E\u0637\u0627 \u062F\u0631 \u0627\u062A\u0635\u0627\u0644 \u0628\u0647 \u062F\u0631\u06AF\u0627\u0647 \u067E\u0631\u062F\u0627\u062E\u062A.", "error");
    } finally{
        paymentInProgress = false;
        if (button.isConnected) {
            button.disabled = false;
            button.textContent = originalText;
        }
    }
}

},{"./authFetch.js":"4DFrK","./price-format.js":"2vwQY","./cart-storage.js":"4uCFz"}],"4DFrK":[function(require,module,exports,__globalThis) {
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

},{}],"2vwQY":[function(require,module,exports,__globalThis) {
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

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}]},["2542G","hFcl5"], "hFcl5", "parcelRequire94c2", {})

//# sourceMappingURL=checkout.4c67473e.js.map
