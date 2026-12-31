import assert from 'node:assert/strict';
import test from 'node:test';
import { mergeRemoteGalleryIntoDeities } from '../remote-gallery.js';

test('merges remote R2 images cleanly without duplicating bundled art', () => {
  const deities = [
    { id: 'hanuman', images: [{ src: './assets/deities/hanuman_1.jpg?v=24' }] },
    { id: 'shiva', images: [] }
  ];
  const manifest = {
    manifestVersion: 2,
    baseUrl: 'https://mantra-darshan-proxy.sachin-mantra-darshan.workers.dev/gallery',
    images: {
      hanuman: [
        { src: 'hanuman/new_1.webp', sourceUrl: '' },
        { src: './assets/deities/hanuman_1.jpg?v=99' } // duplicate should be skipped
      ],
      shiva: [
        'shiva/kailash_1.jpg',
        'https://example.com/shiva_2.jpg'
      ]
    }
  };

  const added = mergeRemoteGalleryIntoDeities(deities, manifest);
  assert.equal(added, 3);
  assert.equal(deities[0].images.length, 2);
  assert.equal(deities[0].images[1].src, 'https://mantra-darshan-proxy.sachin-mantra-darshan.workers.dev/gallery/hanuman/new_1.webp');
  assert.equal(deities[1].images.length, 2);
  assert.equal(deities[1].images[0].src, 'https://mantra-darshan-proxy.sachin-mantra-darshan.workers.dev/gallery/shiva/kailash_1.jpg');
  assert.equal(deities[1].images[1].src, 'https://example.com/shiva_2.jpg');

  // Re-running with same manifest adds 0 duplicates
  assert.equal(mergeRemoteGalleryIntoDeities(deities, manifest), 0);
});
