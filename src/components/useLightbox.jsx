import { useRef, useState } from 'react';
import { move } from '../utility/move.js';
import Lightbox from './Lightbox';

// Membuka foto dari sebuah <ul> berisi tombol foto. Fotonya membesar dari kotaknya ke layar penuh,
// dan saat ditutup kembali ke kotak foto yang terakhir dilihat.
// items: [{ src, alt, caption }]
export const useLightbox = (items, askLink) => {
    const [index, setIndex] = useState(null);
    const listRef = useRef(null);
    const thumbAt = (i) => listRef.current?.children[i]?.querySelector('img');

    const openPhoto = (i, button) => {
        listRef.current = button.closest('ul');
        const thumb = thumbAt(i);
        if (thumb) thumb.style.viewTransitionName = 'photo';
        move('photo', () => {
            if (thumb) thumb.style.viewTransitionName = '';
            setIndex(i);
        });
    };

    const closePhoto = () => {
        const thumb = thumbAt(index);
        move('photo', () => {
            setIndex(null);
            if (thumb) thumb.style.viewTransitionName = 'photo';
        }, () => {
            if (thumb) thumb.style.viewTransitionName = '';
        });
    };

    return {
        openPhoto,
        lightbox: index !== null && (
            <Lightbox items={items} index={index} onChange={setIndex} onClose={closePhoto} askLink={askLink} thumbAt={thumbAt} />
        ),
    };
};
