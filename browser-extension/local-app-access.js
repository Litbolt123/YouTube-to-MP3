(function (root) {
  function mayDirectFetchLocalApp(env) {
    const e = env || {};
    const hasImportScripts = e.importScripts ?? (typeof importScripts === "function");
    const protocol = e.protocol ?? (typeof location !== "undefined" ? location.protocol : "");
    if (hasImportScripts) return true;
    if (protocol === "chrome-extension:") return true;
    return false;
  }

  function shouldDirectFetchFallback(viaSw, env) {
    if (viaSw?.ok) return false;
    if (viaSw && !viaSw.swUnavailable) return false;
    return mayDirectFetchLocalApp(env);
  }

  function createKeyedOnce() {
    let key = "";
    let pending = null;
    return {
      run(currentKey, fn) {
        if (key === currentKey && pending) return pending;
        if (key !== currentKey) {
          key = currentKey;
          pending = null;
        }
        if (!pending) pending = Promise.resolve().then(fn);
        return pending;
      },
      clear() {
        key = "";
        pending = null;
      },
    };
  }

  const api = { mayDirectFetchLocalApp, shouldDirectFetchFallback, createKeyedOnce };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.YtdlLocalAppAccess = api;
})(typeof globalThis !== "undefined" ? globalThis : this);