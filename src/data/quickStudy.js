// Curated one-click study targets for the sidebar.
// Some broad organs (for example heart and brain) do not exist as a single
// mesh in this dataset, so these shortcuts point at a representative structure
// inside that study region.
export const QUICK_STUDY_ITEMS = [
  { id: 'heart', labelKey: 'quick_heart', partId: 'Left ventricle' },
  { id: 'brain', labelKey: 'quick_brain', partId: 'Midbrain.l' },
  { id: 'thyroid', labelKey: 'quick_thyroid', partId: 'Thyroid gland' },
  { id: 'trachea', labelKey: 'quick_trachea', partId: 'Trachea' },
  { id: 'esophagus', labelKey: 'quick_esophagus', partId: 'Oesophagus' },
  { id: 'liver', labelKey: 'quick_liver', partId: 'Liver' },
  { id: 'stomach', labelKey: 'quick_stomach', partId: 'Stomach' },
  { id: 'pancreas', labelKey: 'quick_pancreas', partId: 'Pancreas' },
  { id: 'kidney', labelKey: 'quick_kidney', partId: 'Kidney.r' },
  { id: 'bladder', labelKey: 'quick_bladder', partId: 'Urinary bladder' }
];
