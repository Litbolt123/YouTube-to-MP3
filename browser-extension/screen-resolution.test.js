const assert = require("assert");
const {
  toPhysicalPixels,
  snapToStandardHeight,
  preferredVideoHeightFromLogical,
  readScreenPreferredVideoHeight,
  reconcileReportedScreenHeight,
  suggestedQualityLimitNote,
} = require("./screen-resolution.js");

const heliosWin = {
  screen: { height: 1067, width: 1707 },
  devicePixelRatio: 1.5,
};

assert.strictEqual(preferredVideoHeightFromLogical(1080, 1.333), 1440);
assert.strictEqual(preferredVideoHeightFromLogical(1440, 1), 1440);
assert.strictEqual(toPhysicalPixels(1080, 1.333), 1440);
assert.strictEqual(toPhysicalPixels(1440, 1), 1440);

assert.strictEqual(toPhysicalPixels(1067, 1.5), 1601);
assert.strictEqual(preferredVideoHeightFromLogical(1067, 1.5), 1440);
assert.strictEqual(snapToStandardHeight(1600), 1440);
assert.strictEqual(snapToStandardHeight(1601), 1440);
assert.strictEqual(preferredVideoHeightFromLogical(1080, 1), 1080);
assert.strictEqual(preferredVideoHeightFromLogical(1920, 1), 1440);
assert.strictEqual(preferredVideoHeightFromLogical(2160, 1), 2160);

assert.strictEqual(
  readScreenPreferredVideoHeight({ screen: { height: 1080, width: 1920 }, devicePixelRatio: 1.333 }),
  1440
);
assert.strictEqual(
  readScreenPreferredVideoHeight({ screen: { height: 1440, width: 2560 }, devicePixelRatio: 1 }),
  1440
);
assert.strictEqual(
  readScreenPreferredVideoHeight({ screen: { height: 1067, width: 1707 }, devicePixelRatio: 1.5 }),
  1440
);
assert.strictEqual(
  readScreenPreferredVideoHeight({ screen: { height: 1600, width: 2560 }, devicePixelRatio: 1 }),
  1440
);

assert.strictEqual(reconcileReportedScreenHeight(1440, heliosWin), 1440);
assert.strictEqual(reconcileReportedScreenHeight(1067, heliosWin), 1440);
assert.strictEqual(reconcileReportedScreenHeight(1080, heliosWin), 1440);
assert.strictEqual(reconcileReportedScreenHeight(1601, heliosWin), 1440);

assert.strictEqual(suggestedQualityLimitNote(1440, 1080, 1080), "video max");
assert.strictEqual(suggestedQualityLimitNote(1440, 2160, 1440), "your screen");
assert.strictEqual(suggestedQualityLimitNote(1440, 1440, 1440), "screen = video max");
assert.strictEqual(suggestedQualityLimitNote(1440, 2160, 1080), null);

console.log("screen-resolution tests passed");