(function (root) {
  // why: Windows display scaling makes screen.height CSS pixels (2560x1600 at 150% is 1707x1067).
  // Use height, not max(width, height): width 2560 would snap to 4K on this 1600p panel.
  const STANDARD_HEIGHTS = [2160, 1440, 1080, 720, 480, 360];

  function toPhysicalPixels(logical, dpr) {
    const logicalN = Number(logical);
    if (!Number.isFinite(logicalN) || logicalN <= 0) return 0;
    const scale = Number(dpr);
    const s = Number.isFinite(scale) && scale > 0 ? scale : 1;
    return Math.max(1, Math.round(logicalN * s));
  }

  function snapToStandardHeight(pixels) {
    const p = Number(pixels);
    if (!Number.isFinite(p) || p <= 0) return 1080;
    for (const rung of STANDARD_HEIGHTS) {
      if (p >= rung) return rung;
    }
    return STANDARD_HEIGHTS[STANDARD_HEIGHTS.length - 1];
  }

  function preferredVideoHeightFromLogical(logicalHeight, dpr) {
    return snapToStandardHeight(toPhysicalPixels(logicalHeight, dpr));
  }

  function readScreenPreferredVideoHeight(win) {
    const w = win || (typeof window !== "undefined" ? window : null);
    if (!w || !w.screen) return 1080;
    const logical = Number(w.screen.height);
    const dpr = Number(w.devicePixelRatio);
    if (!Number.isFinite(logical) || logical <= 0) return 1080;
    return preferredVideoHeightFromLogical(logical, Number.isFinite(dpr) && dpr > 0 ? dpr : 1);
  }

  function reconcileReportedScreenHeight(reported, win) {
    const fromBrowser = readScreenPreferredVideoHeight(win);
    const n = Number(reported);
    if (!Number.isFinite(n) || n <= 0) return fromBrowser;
    const w = win || (typeof window !== "undefined" ? window : null);
    let physicalEstimate = 0;
    if (w?.screen) {
      const logical = Number(w.screen.height);
      const dpr = Number(w.devicePixelRatio);
      if (Number.isFinite(logical) && logical > 0) {
        physicalEstimate = toPhysicalPixels(logical, Number.isFinite(dpr) && dpr > 0 ? dpr : 1);
      }
    }
    // why: /health can send CSS height (1067) or stale 1080; ignore below ~85% of browser physical estimate.
    if (physicalEstimate > 0 && n < physicalEstimate * 0.85) return fromBrowser;
    if (STANDARD_HEIGHTS.includes(n)) return n;
    return snapToStandardHeight(n);
  }

  function suggestedQualityLimitNote(screenHeight, videoBestHeight, suggestedHeight) {
    const screen = Number(screenHeight);
    const best = Number(videoBestHeight);
    const suggested = Number(suggestedHeight);
    if (!Number.isFinite(screen) || !Number.isFinite(best) || !Number.isFinite(suggested)) return null;
    if (suggested === best && best < screen) return "video max";
    if (suggested === screen && best > screen) return "your screen";
    if (suggested === screen && best === screen) return "screen = video max";
    return null;
  }

  const api = {
    toPhysicalPixels,
    snapToStandardHeight,
    preferredVideoHeightFromLogical,
    readScreenPreferredVideoHeight,
    reconcileReportedScreenHeight,
    suggestedQualityLimitNote,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.YtdlScreenResolution = api;
})(typeof globalThis !== "undefined" ? globalThis : this);