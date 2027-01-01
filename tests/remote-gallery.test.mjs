import assert from 'node:assert/strict';
import test from 'node:test';
import {
  mergeRemoteGalleryIntoDeities,
  applyCatalogOverridesToDeities,
  applyRemotePrayerOverrides
} from '../remote-gallery.js';

test('merges remote images cleanly without duplicating bundled art', () => {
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
        { src: './assets/deities/hanuman_1.jpg?v=99' },
        { src: 'deities/hanuman_1.jpg' }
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

test('applies remote catalog overrides: add/delete deities, delete images, add/delete prayers', () => {
  const baseDeities = [
    {
      id: 'hanuman',
      name: 'Lord Hanuman',
      images: [{ src: './assets/deities/hanuman_2.jpg?v=24' }, { src: './assets/deities/hanuman_1.jpg?v=24' }]
    },
    { id: 'old_deity', name: 'Old Deity', images: [] }
  ];
  const overrides = {
    deletedDeityIds: ['old_deity'],
    deletedImageSrcs: { hanuman: ['hanuman_1.jpg'] },
    primaryImageSrcs: { hanuman: 'hanuman_2.jpg' },
    updatedDeities: {
      hanuman: { name: 'Shri Hanuman Ji', primaryMantra: 'Om Ham Hanumate Namaha' }
    },
    addedDeities: [
      {
        id: 'new_saint',
        name: 'Sri Ramakrishna Test',
        category: 'saints',
        primaryMantra: 'Om Shanti',
        images: ['deities/new_saint_1.jpg']
      }
    ],
    deletedPrayerLabels: { hanuman: ['Beej Mantra'] },
    updatedPrayers: {
      hanuman: {
        Chalisa: { title: 'Shri Hanuman Chalisa (Edited)', native: 'श्री गुरु चरण सरोज रज...' }
      }
    },
    addedPrayers: {
      hanuman: [
        { tabLabel: 'Custom Stuti', title: 'Hanuman Stuti', nativeTitle: 'हनुमान स्तुति', en: 'Om Hanumate Namaha', native: 'ॐ हनुमते नमः' }
      ]
    }
  };
  const manifest = { baseUrl: 'https://sachin-imt.github.io/mantra-darshan-art', images: {} };
  const merged = applyCatalogOverridesToDeities(baseDeities, overrides, manifest);
  assert.equal(merged.length, 2);
  assert.equal(merged.find((d) => d.id === 'old_deity'), undefined);
  assert.equal(merged.find((d) => d.id === 'hanuman').name, 'Shri Hanuman Ji');
  assert.equal(merged.find((d) => d.id === 'hanuman').images.length, 1);
  assert.equal(merged.find((d) => d.id === 'hanuman').images[0].src, './assets/deities/hanuman_2.jpg?v=24');
  assert.equal(merged.find((d) => d.id === 'new_saint').images[0].src, 'https://sachin-imt.github.io/mantra-darshan-art/deities/new_saint_1.jpg');

  const prayers = applyRemotePrayerOverrides(
    [
      { tabLabel: 'Chalisa', title: 'Hanuman Chalisa', nativeTitle: 'हनुमान चालीसा', en: 'a', native: 'अ' },
      { tabLabel: 'Beej Mantra', title: 'Hanuman Beej', nativeTitle: 'हनुमान बीज', en: 'b', native: 'ब' }
    ],
    'hanuman',
    overrides
  );
  assert.equal(prayers.length, 2);
  assert.equal(prayers[0].title, 'Shri Hanuman Chalisa (Edited)');
  assert.equal(prayers[0].native, 'श्री गुरु चरण सरोज रज...');
  assert.equal(prayers[1].tabLabel, 'Custom Stuti');
  assert.equal(prayers[1].native, 'ॐ हनुमते नमः');
});
