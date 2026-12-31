// Semua foto studio berbanding 3:2, jadi satu foto besar dan dua foto kecil
// selalu pas tanpa memotong siapa pun. Foto besarnya bergantian kiri dan kanan.
export const placement = (index, total) => {
    const rest = total % 3;
    if (index >= total - rest) {
        return rest === 1
            ? { cell: 'col-span-2 md:col-span-6 aspect-[3/2] md:aspect-[2/1]', sizes: '100vw', ratio: 2 }
            : { cell: 'md:col-span-3 aspect-[3/2]', sizes: '50vw', ratio: 1.5 };
    }
    if (index % 6 === 0) return { cell: 'col-span-2 aspect-[3/2] md:col-span-4 md:row-span-2 md:aspect-auto', sizes: '(min-width: 768px) 66vw, 100vw', ratio: 1.5 };
    if (index % 6 === 4) return { cell: 'col-span-2 aspect-[3/2] md:col-span-4 md:col-start-3 md:row-span-2 md:aspect-auto', sizes: '(min-width: 768px) 66vw, 100vw', ratio: 1.5 };
    return { cell: 'md:col-span-2 aspect-[3/2]', sizes: '(min-width: 768px) 33vw, 50vw', ratio: 1.5, small: true };
};

// Pas foto berlatar warna polos, dan di kotak besar warnanya mendominasi halaman.
// Pas foto yang jatuh di sana ditukar dengan foto terdekat di kotak kecil; urutan yang lain tetap.
export const plainPhotosSmall = (products) => {
    const list = [...products];
    const isSmall = (i) => Boolean(placement(i, list.length).small);
    list.forEach((product, i) => {
        if (product.category !== 'other' || isSmall(i)) return;
        const spots = list.flatMap((other, j) => (isSmall(j) && other.category !== 'other' ? [j] : []));
        if (spots.length === 0) return;
        const nearest = spots.reduce((a, b) => (Math.abs(b - i) < Math.abs(a - i) ? b : a));
        [list[i], list[nearest]] = [list[nearest], list[i]];
    });
    return list;
};
