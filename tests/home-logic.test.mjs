import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const logic = require('../assets/js/home-logic.js');

test('hero scroll progress advances forward on scroll down and reverses smoothly on backscroll', () => {
  const trackTop = 0;
  const trackHeight = 4600;
  const vh = 900;
  const scrollable = trackHeight - vh; // 3700

  assert.equal(logic.computeScrollProgress(0, trackTop, trackHeight, vh), 0);
  const mid = logic.computeScrollProgress(scrollable * 0.5, trackTop, trackHeight, vh);
  assert.ok(Math.abs(mid - 0.5) < 1e-6);
  assert.equal(logic.computeScrollProgress(scrollable, trackTop, trackHeight, vh), 1);

  // Frame index strictly increases forward and decreases backward
  const fStart = logic.computeHeroFrameIndex(0, 90);
  const fMid = logic.computeHeroFrameIndex(mid, 90);
  const fEnd = logic.computeHeroFrameIndex(1, 90);
  const fBack = logic.computeHeroFrameIndex(logic.computeScrollProgress(scrollable * 0.15, trackTop, trackHeight, vh), 90);

  assert.equal(fStart, 0);
  assert.equal(fMid, 45);
  assert.equal(fEnd, 89);
  assert.ok(fBack < fMid && fBack > fStart, 'backscroll frame index must decrease cleanly');
});

test('hero 5 scroll beats alternate corners cleanly forward and backward', () => {
  const b0 = logic.getActiveHeroBeat(0.05);
  const b1 = logic.getActiveHeroBeat(0.30);
  const b2 = logic.getActiveHeroBeat(0.50);
  const b3 = logic.getActiveHeroBeat(0.70);
  const b4 = logic.getActiveHeroBeat(0.92);

  assert.equal(b0.index, 0);
  assert.equal(b0.beat.align, 'bottom-left');
  assert.equal(b0.beat.hasActions, true);

  assert.equal(b1.index, 1);
  assert.equal(b1.beat.align, 'bottom-right');

  assert.equal(b2.index, 2);
  assert.equal(b2.beat.align, 'top-left');

  assert.equal(b3.index, 3);
  assert.equal(b3.beat.align, 'bottom-right');

  assert.equal(b4.index, 4);
  assert.equal(b4.beat.align, 'top-left');

  // Reversing back to start restores Beat 0 fully visible
  const bBack = logic.getActiveHeroBeat(0.0);
  assert.equal(bBack.index, 0);
  assert.equal(bBack.opacity, 1);
});

test('rail hanger neighbor-parting shifts neighbors left and right and scales hovered piece', () => {
  const idle = logic.computeRailHangerOffsets(5, -1);
  assert.equal(idle.length, 5);
  assert.equal(idle[2].shiftX, 0);
  assert.equal(idle[2].rotateY, 0);

  const hovered = logic.computeRailHangerOffsets(5, 2);
  assert.equal(hovered[2].isHovered, true);
  assert.equal(hovered[2].rotateY, 0);
  assert.ok(hovered[2].scale > 1.1);
  assert.ok(hovered[1].shiftX < 0, 'left neighbor must shift left');
  assert.ok(hovered[3].shiftX > 0, 'right neighbor must shift right');
});

test('rack items have unique side-to-front hanger pairs and accurate category counts', () => {
  assert.equal(logic.RACK_ITEMS.length, 9);

  const frontSet = new Set();
  const sideSet = new Set();
  for (const item of logic.RACK_ITEMS) {
    assert.ok(item.sideImg && item.frontImg, `${item.id} must define sideImg and frontImg`);
    assert.notEqual(item.sideImg, item.frontImg, `${item.id} sideImg must differ from frontImg`);
    assert.ok(!frontSet.has(item.frontImg), `duplicate frontImg: ${item.frontImg}`);
    assert.ok(!sideSet.has(item.sideImg), `duplicate sideImg: ${item.sideImg}`);
    frontSet.add(item.frontImg);
    sideSet.add(item.sideImg);
  }

  const counts = logic.getRackCategoryCounts();
  assert.equal(counts.all, 9);
  assert.equal(counts['lehengas-sarees'], 2);
  assert.equal(counts['anarkalis-gowns'], 2);
  assert.equal(counts['kurta-suits'], 2);
  assert.equal(counts['shararas-coords'], 1);
  assert.equal(counts['kids-girls'], 2);

  const onlyLehengas = logic.filterRackItems(logic.RACK_ITEMS, 'lehengas-sarees');
  assert.equal(onlyLehengas.length, counts['lehengas-sarees']);
  assert.ok(onlyLehengas.every((item) => item.categories.includes('lehengas-sarees')));
});

test('catalog sections use unique images and official Instagram Reel embeds', () => {
  assert.equal(new Set(logic.SIX_MOODS.map((m) => m.img)).size, logic.SIX_MOODS.length);
  assert.equal(new Set(logic.TRY_LOOKS.map((l) => l.img)).size, logic.TRY_LOOKS.length);
  assert.equal(new Set(logic.PICK_SILKS.map((s) => s.img)).size, logic.PICK_SILKS.length);
  assert.equal(new Set(logic.MUSE_EDIT_CARDS.map((c) => c.img)).size, logic.MUSE_EDIT_CARDS.length);
  assert.equal(new Set(logic.BRIDAL_ITEMS.map((b) => b.img)).size, logic.BRIDAL_ITEMS.length);

  assert.equal(logic.MUSE_REELS.length, 5);
  assert.equal(new Set(logic.MUSE_REELS.map((r) => r.shortcode)).size, 5);
  for (const reel of logic.MUSE_REELS) {
    assert.ok(reel.shortcode && reel.shortcode.length >= 8);
    assert.equal(reel.embedUrl, `https://www.instagram.com/reel/${reel.shortcode}/embed/`);
    assert.equal(reel.handle, '@asrithafashionmallguntur');
  }
});

test('bundle pricing computes 10% off accurately for 6-piece Try the Look and 3-strand weave', () => {
  const bridalLook = logic.TRY_LOOKS[5];
  assert.equal(bridalLook.name, 'Rose-Gold Lehenga Saree');
  assert.equal(bridalLook.pieces.length, 6);
  const pricing = logic.calcBundlePricing(bridalLook.pieces.map((p) => p.price), 10);
  assert.equal(pricing.original, 7600);
  assert.equal(pricing.savings, 760);
  assert.equal(pricing.finalPrice, 6840);
});

test('trio weave selection toggles cleanly and caps at 3 strands', () => {
  let sel = [];
  sel = logic.updateTrioSelection(sel, 'sw-1', 3);
  sel = logic.updateTrioSelection(sel, 'sw-2', 3);
  sel = logic.updateTrioSelection(sel, 'sw-3', 3);
  assert.deepEqual(sel, ['sw-1', 'sw-2', 'sw-3']);

  // Adding 4th rotates oldest out
  sel = logic.updateTrioSelection(sel, 'sw-4', 3);
  assert.deepEqual(sel, ['sw-2', 'sw-3', 'sw-4']);

  // Clicking existing removes it
  sel = logic.updateTrioSelection(sel, 'sw-3', 3);
  assert.deepEqual(sel, ['sw-2', 'sw-4']);
});

test('pick arc, bridal arc, and reel cylinder transforms center cleanly, scale full-width, and respond in 3D during drag', () => {
  const pk0 = logic.computePickArcTransform(0, 0, 1440);
  assert.equal(pk0.x, 0);
  assert.equal(pk0.rotate, 0);
  assert.equal(pk0.scale, 1);

  const pkL = logic.computePickArcTransform(-2, 0, 1440);
  const pkR = logic.computePickArcTransform(2, 0, 1440);
  assert.ok(Math.abs(pkL.x + pkR.x) < 1e-6, 'pick arc must be perfectly symmetric left and right');
  assert.ok(Math.abs(pkL.y - pkR.y) < 1e-6, 'pick arc vertical curve must be symmetric');
  const pkWide = logic.computePickArcTransform(2, 0, 1920);
  assert.ok(pkWide.x > pkR.x, 'pick arc widens cleanly on 1920px viewports');

  const br0 = logic.computeBridalArcTransform(0, 0, 1440);
  assert.equal(br0.x, 0);
  assert.equal(br0.z, 0);
  assert.equal(br0.rotate, 0);
  assert.equal(br0.rotateY, 0);
  assert.equal(br0.scale, 1);

  const brR = logic.computeBridalArcTransform(2, 0, 1440);
  assert.ok(brR.x > 0 && brR.rotate > 0 && brR.z < 0 && brR.rotateY < 0 && brR.opacity < 1);
  const brWide = logic.computeBridalArcTransform(2, 0, 1920);
  assert.ok(brWide.x > brR.x, 'bridal fan expands full-width on 1920px viewports');

  const brDragging = logic.computeBridalArcTransform(0.4, 2.5, 1440);
  assert.ok(brDragging.rotateY < logic.computeBridalArcTransform(0.4, 0, 1440).rotateY, 'dragging adds 3D velocity banking');
  assert.ok(brDragging.rotateX > 0, 'dragging tilts stage pitch subtly');

  const rl0 = logic.computeReelCylinderTransform(0, 0, 1440);
  assert.equal(rl0.rotateY, 0);
  assert.equal(rl0.z, 0);
  assert.ok(rl0.scale >= 1);

  const rlL = logic.computeReelCylinderTransform(-2, 0, 1440);
  const rlR = logic.computeReelCylinderTransform(2, 0, 1440);
  assert.ok(rlL.rotateY < 0 && rlR.rotateY > 0 && rlL.z < 0, 'reel ribbon angles outer edges away in 3D');
  assert.ok(Math.abs(rlL.x + rlR.x) < 1e-6, 'reel cylinder must spread symmetrically left and right');
  assert.ok(logic.computeReelCylinderTransform(2, 0, 1920).x > rlR.x, 'reel cylinder expands full-width on 1920px viewports');

  const rlDrag = logic.computeReelCylinderTransform(0.35, -2.5, 1440);
  assert.ok(rlDrag.rotateY > logic.computeReelCylinderTransform(0.35, 0, 1440).rotateY, 'reel cylinder leans into horizontal drag');
});

test('ring offset wrapping and inertia drag snapping work smoothly across boundaries', () => {
  assert.equal(logic.wrapContinuousOffset(0, 6.8, 7), 0.20000000000000018);
  assert.ok(Math.abs(logic.wrapContinuousOffset(6, 0.2, 7) - (-1.2)) < 1e-6);
  assert.ok(Math.abs(logic.wrapContinuousOffset(1, 0.5, 10) - 0.5) < 1e-6);

  // Slow release snaps to nearest card
  assert.equal(logic.computeDragSnapTarget(3.4, 0), 3);
  assert.equal(logic.computeDragSnapTarget(3.6, 0), 4);
  // Fast flick throws forward/backward smoothly
  assert.ok(logic.computeDragSnapTarget(3.1, 4.0) >= 4);
  assert.ok(logic.computeDragSnapTarget(3.1, -4.0) <= 2);
});
