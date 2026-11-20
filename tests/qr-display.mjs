import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderQRCode } from '../public/js/qr-display.js';

test('QR generation works without a CDN global across independent sessions', () => {
  assert.equal(globalThis.qrcode, undefined);
  const originalDocument = globalThis.document;
  globalThis.document = { createElement: () => ({ style: {}, innerHTML: '' }) };
  try {
    const images = new Set();
    for (let i = 0; i < 12; i++) {
      const element = { innerHTML: '', appendChild(child) { this.child = child; } };
      renderQRCode(element, `https://sharetto.web.app/upload.html?session=independent${i}&mode=p2p`);
      assert.equal(element.innerHTML, '');
      assert.match(element.child.innerHTML, /<svg[\s>]/);
      assert.match(element.child.innerHTML, /<path[\s>]/);
      images.add(element.child.innerHTML);
    }
    assert.equal(images.size, 12, 'each session gets its own QR code');
  } finally {
    if (originalDocument === undefined) delete globalThis.document;
    else globalThis.document = originalDocument;
  }
});
