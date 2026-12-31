// `value` adalah nilai di database. Ejaan "prewededding" dipertahankan karena
// data lama memakainya; yang tampil di alamat situs adalah `slug`.
export const CATEGORIES = [
    { value: 'wedding', slug: 'wedding' },
    { value: 'graduation', slug: 'graduation' },
    { value: 'maternity', slug: 'maternity' },
    { value: 'prewededding', slug: 'prewedding' },
    { value: 'studio', slug: 'studio' },
    { value: 'other', slug: 'other' },
    { value: 'product', slug: 'product' },
];

export const categoryFromSlug = (slug) =>
    CATEGORIES.find((c) => c.slug === slug || c.value === slug);

export const categoryPath = (value) =>
    `/products/${CATEGORIES.find((c) => c.value === value)?.slug ?? ''}`;
