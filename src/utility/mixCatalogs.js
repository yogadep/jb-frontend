const ORDER = ['wedding', 'other', 'graduation', 'maternity', 'prewededding', 'studio', 'product'];

// Untuk foto berjalan di beranda: bergiliran dari tiap katalog supaya dua belas foto yang tampil beragam.
// Di dalam satu katalog, urutannya tetap dari yang terbaru.
export const mixCatalogs = (products) => {
    const piles = new Map(ORDER.map((category) => [category, []]));
    products.forEach((product) => {
        if (!piles.has(product.category)) piles.set(product.category, []);
        piles.get(product.category).push(product);
    });
    const mixed = [];
    for (let round = 0; mixed.length < products.length; round += 1) {
        piles.forEach((pile) => { if (pile[round]) mixed.push(pile[round]); });
    }
    return mixed;
};
