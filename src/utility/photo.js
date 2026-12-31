const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/;
const WIDTHS = [480, 800, 1200, 1600];

// Meminta Cloudinary mengirim foto selebar yang dibutuhkan, dalam format teringan
// yang didukung browser. Beberapa foto asli di sana berukuran lebih dari 3 MB.
export const photoUrl = (src, width) =>
    src?.replace(CLOUDINARY, `$1f_auto,q_auto,c_limit,w_${width}/$2`);

export const photoSrcSet = (src) =>
    CLOUDINARY.test(src ?? '')
        ? WIDTHS.map((w) => `${photoUrl(src, w)} ${w}w`).join(', ')
        : undefined;
