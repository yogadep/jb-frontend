import { PHOTOS } from './photos.js';
import { CATEGORIES } from './categoryList.js';

export { CATEGORIES, categoryFromSlug, categoryPath } from './categoryList.js';

const COVERS = {
    wedding: PHOTOS.pasangan,
    graduation: PHOTOS.keluarga,
    maternity: PHOTOS.siluet,
    prewededding: PHOTOS.ilalang,
    studio: PHOTOS.studio,
    other: PHOTOS.pasfoto,
};

// Enam katalog yang tampil di menu dan beranda, masing-masing dengan foto sampul
export const CATALOGS = CATEGORIES
    .filter(({ value }) => COVERS[value])
    .map((category) => ({ ...category, cover: COVERS[category.value] }));
