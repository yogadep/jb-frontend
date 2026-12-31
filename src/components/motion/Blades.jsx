import { Fragment, useEffect, useRef, useState } from 'react';
import { FULL_SCREEN } from '../../data/photos.js';
import Picture from '../Picture';

export const ready = (photo, sizes = FULL_SCREEN) => {
    const image = new Image();
    image.sizes = sizes;
    image.srcset = photo.srcSet;
    image.src = photo.src;
    return image.decode().catch(() => { /* gagal diunduh: tetap ganti, alt atau latar yang tampil */ });
};

// Menampilkan satu foto. Saat `photo` berganti, foto baru masuk lewat bilah-bilah miring
// yang bergantian datang dari atas dan bawah, menutup foto lama.
const Blades = ({ photo, sizes = FULL_SCREEN, count = 6, imageClass = '' }) => {
    const [layers, setLayers] = useState([{ id: 0, photo }]);
    const shown = useRef(photo);

    useEffect(() => {
        if (shown.current === photo) return undefined;
        let stale = false;
        ready(photo, sizes).then(() => {
            if (stale) return;
            shown.current = photo;
            setLayers((all) => [...all, { id: all.at(-1).id + 1, photo }]);
        });
        return () => { stale = true; };
    }, [photo, sizes]);

    // Setelah bilah terakhir menutup, lapisan di bawahnya tidak terlihat lagi
    const settle = (id) => setLayers((all) => all.filter((layer) => layer.id >= id));

    return (
        <div className="blades" style={{ '--n': count }}>
            {/* Kunci per lapisan: tanpa ini, bilah yang sedang bergerak mengulang dari awal saat lapisan di bawahnya dibuang */}
            {layers.map((layer, depth) => (
                <Fragment key={layer.id}>
                    {depth === 0 ? (
                        <Picture photo={layer.photo} sizes={sizes} eager className={`absolute inset-0 size-full ${imageClass}`} />
                    ) : Array.from({ length: count }, (_, i) => (
                        <div key={i} className="blade" style={{ '--i': i, '--d': i % 2 ? -1 : 1 }}>
                            <div
                                className="door"
                                onAnimationEnd={i === count - 1 ? (e) => { if (e.target === e.currentTarget) settle(layer.id); } : undefined}
                            >
                                <div className="pane">
                                    <Picture photo={layer.photo} sizes={sizes} eager className="absolute inset-0 size-full" />
                                </div>
                            </div>
                        </div>
                    ))}
                </Fragment>
            ))}
        </div>
    );
};

export default Blades;
