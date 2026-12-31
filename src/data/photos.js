// Foto yang dipasang tetap di halaman, tersedia dalam beberapa lebar supaya
// layar kecil tidak mengunduh ukuran besar. Foto katalog dan post datang dari API.
const files = import.meta.glob('../assets/site/*.webp', { eager: true, import: 'default' });

// focus: titik penting foto (biasanya wajah) yang harus tetap terlihat saat foto terpotong layar
const photo = (name, focus = '50% 50%') => {
    const sizes = [800, 1280, 1920]
        .map((width) => [width, files[`../assets/site/${name}-${width}.webp`]])
        .filter(([, url]) => url);
    return {
        src: sizes.find(([width]) => width === 1280)[1],
        srcSet: sizes.map(([width, url]) => `${url} ${width}w`).join(', '),
        focus,
    };
};

export const PHOTOS = {
    akad: photo('akad', '55% 35%'),
    wisuda: photo('wisuda', '56% 40%'),
    taman: photo('taman', '53% 30%'),
    kabut: photo('kabut', '52% 30%'),
    mahar: photo('mahar', '42% 50%'),
    pengantin: photo('pengantin', '45% 40%'),
    bukit: photo('bukit', '30% 45%'),
    pasangan: photo('pasangan', '56% 35%'),
    pelaminan: photo('pelaminan', '51% 70%'),
    keluarga: photo('keluarga', '49% 40%'),
    siluet: photo('siluet', '48% 40%'),
    ilalang: photo('ilalang', '47% 40%'),
    studio: photo('studio', '50% 60%'),
    pasfoto: photo('pasfoto', '51% 45%'),
    step1: photo('step1', '52% 50%'),
    step2: photo('step2', '50% 55%'),
    step3: photo('step3', '55% 50%'),
    step4: photo('step4', '48% 45%'),
    craft1: photo('craft1', '42% 45%'),
    craft2: photo('craft2', '42% 50%'),
    craft3: photo('craft3', '45% 55%'),
    craft4: photo('craft4', '45% 45%'),
    craft5: photo('craft5', '45% 50%'),
    craft6: photo('craft6', '50% 60%'),
};

// Foto 3:2 yang menutup layar tegak dipotong kiri-kanannya, jadi lebar
// yang dibutuhkan ditentukan oleh tinggi layar.
export const FULL_SCREEN = 'max(100vw, 150vh)';
