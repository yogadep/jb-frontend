import { test } from 'node:test';
import assert from 'node:assert/strict';
import id from '../src/i18n/id.js';
import en from '../src/i18n/en.js';
import { translate } from '../src/i18n/translate.js';
import { toWaNumber, waLink } from '../src/utility/whatsapp.js';
import { photoUrl, photoSrcSet } from '../src/utility/photo.js';
import { CATEGORIES, categoryFromSlug } from '../src/data/categoryList.js';
import { errorKey } from '../src/utility/errorKey.js';
import { mixCatalogs } from '../src/utility/mixCatalogs.js';
import { newestFirst } from '../src/utility/newestFirst.js';
import { placement, plainPhotosSmall } from '../src/utility/photoLayout.js';

const flatten = (obj, prefix = '') =>
    Object.entries(obj).flatMap(([k, v]) =>
        typeof v === 'object' ? flatten(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]]);
const vars = (s) => (s.match(/\{\w+\}/g) || []).sort().join();

test('bahasa Indonesia dan Inggris punya teks yang sama lengkapnya', () => {
    const a = Object.fromEntries(flatten(id));
    const b = Object.fromEntries(flatten(en));
    assert.deepEqual(Object.keys(a).sort(), Object.keys(b).sort());
    for (const key of Object.keys(a)) {
        assert.ok(a[key].trim() && b[key].trim(), `${key} kosong`);
        assert.equal(vars(a[key]), vars(b[key]), `isian {…} di ${key} berbeda`);
    }
});

test('translate mengisi variabel dan menampilkan key kalau teksnya tidak ada', () => {
    assert.equal(translate({ a: { b: 'Halo {name}' } }, 'a.b', { name: 'Rani' }), 'Halo Rani');
    assert.equal(translate({}, 'tidak.ada'), 'tidak.ada');
});

test('nomor lokal diubah ke format WhatsApp', () => {
    for (const n of ['0878-8899-7180', '087888997180', '+62 878 8899 7180', '6287888997180', '87888997180']) {
        assert.equal(toWaNumber(n), '6287888997180', n);
    }
});

test('pesan WhatsApp dengan baris baru dan simbol tetap utuh', () => {
    const text = 'Halo, saya Budi & Ani.\nTanggal: 12/3?';
    assert.equal(new URL(waLink('0858-1000-7180', text)).searchParams.get('text'), text);
});

test('foto Cloudinary diminta seukuran layar, URL lain dibiarkan', () => {
    const src = 'https://res.cloudinary.com/jibocloud/image/upload/v1738/posts/a.jpg';
    assert.equal(photoUrl(src, 800), 'https://res.cloudinary.com/jibocloud/image/upload/f_auto,q_auto,c_limit,w_800/v1738/posts/a.jpg');
    assert.equal(photoUrl('/assets/a.webp', 800), '/assets/a.webp');
    assert.equal(photoUrl(undefined, 800), undefined);
    assert.match(photoSrcSet(src), / 480w, .* 1600w$/);
    assert.equal(photoSrcSet('/assets/a.webp'), undefined);
});

test('alamat kategori lama dan baru menuju kategori yang sama', () => {
    assert.equal(categoryFromSlug('prewedding').value, 'prewededding');
    assert.equal(categoryFromSlug('prewededding').value, 'prewededding');
    assert.equal(categoryFromSlug('ngawur'), undefined);
    for (const c of CATEGORIES) assert.ok(id.category[c.value] && en.category[c.value], c.value);
});

test('error API diterjemahkan ke pesan yang bisa ditindaklanjuti', () => {
    assert.equal(errorKey({ status: 'FETCH_ERROR' }), 'error.offline');
    assert.equal(errorKey({ status: 409 }), 'error.emailTaken');
    assert.equal(errorKey({ status: 413 }), 'error.tooLarge');
    assert.equal(errorKey({ status: 400, data: { error: [{ msg: 'x' }] } }), 'error.invalid');
    assert.equal(errorKey({ status: 503 }), 'error.server');
    assert.equal(errorKey(undefined), 'error.server');
});

test('katalog disusun bergiliran tanpa ada foto yang hilang', () => {
    const make = (category, n) => Array.from({ length: n }, (_, i) => ({ category, id: `${category}${i}` }));
    const products = [...make('other', 2), ...make('wedding', 3), ...make('studio', 1), ...make('kategori-baru', 1)];
    const mixed = mixCatalogs(products).map((p) => p.id);
    assert.deepEqual(mixed, ['wedding0', 'other0', 'studio0', 'kategori-baru0', 'wedding1', 'other1', 'wedding2']);
    assert.deepEqual(mixCatalogs([]), []);
});

test('foto dan post diurutkan dari yang terbaru, apa pun urutan dari API', () => {
    const items = ['2025-02-01T07:01:00.000Z', '2025-02-03T12:52:00.000Z', '2025-02-02T14:51:00.000Z'].map((createdAt) => ({ createdAt }));
    assert.deepEqual(newestFirst(items).map((i) => i.createdAt.slice(8, 10)), ['03', '02', '01']);
    assert.equal(items[0].createdAt.slice(8, 10), '01', 'data dari API tidak boleh ikut berubah');
});

test('pas foto pindah ke kotak kecil, urutan foto lain dan jumlahnya tetap', () => {
    const products = ['other', ...Array(18).fill('wedding'), 'other'].map((category, id) => ({ category, id }));
    const shown = plainPhotosSmall(products);
    assert.equal(new Set(shown.map((p) => p.id)).size, 20);
    shown.forEach((p, i) => { if (p.category === 'other') assert.ok(placement(i, 20).small, `pas foto di kotak besar: ${i}`); });
    assert.deepEqual(shown.slice(0, 4).map((p) => p.id), [1, 0, 2, 3]);
    const onlyPlain = [{ category: 'other', id: 1 }];
    assert.deepEqual(plainPhotosSmall(onlyPlain), onlyPlain);
});
