import { describe, it, expect } from 'vitest';
import { QUICK_STUDY_ITEMS } from '../src/data/quickStudy.js';

describe('QUICK_STUDY_ITEMS', () => {
  it('offers ten curated shortcuts', () => {
    expect(QUICK_STUDY_ITEMS).toHaveLength(10);
  });

  it('uses stable part targets for each shortcut', () => {
    expect(QUICK_STUDY_ITEMS.map(item => item.partId)).toEqual([
      'Left ventricle',
      'Midbrain.l',
      'Thyroid gland',
      'Trachea',
      'Oesophagus',
      'Liver',
      'Stomach',
      'Pancreas',
      'Kidney.r',
      'Urinary bladder'
    ]);
  });
});
