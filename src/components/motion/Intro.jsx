import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { animate, cubicBezier, useReducedMotion } from 'motion/react';
import { LETTERS } from '../logoPaths.js';

const KEY = 'jibo-intro';
const WIDTH = 1280;
const HEIGHT = 205.8;
const I_CENTER = [494.9, 102.9]; // titik tengah huruf I, tempat kamera masuk
const I_WIDTH = 86.5;
const LEAN = 0.537;

const slide = cubicBezier(0.16, 1, 0.3, 1);
const dive = cubicBezier(0.7, 0, 0.25, 1);
const mix = (a, b, t) => a + (b - a) * t;
const part = (t, from, to) => Math.min(1, Math.max(0, (t - from) / (to - from)));

const alreadySeen = () => {
    try {
        return sessionStorage.getItem(KEY) !== null;
    } catch {
        return true;
    }
};

// Pembuka kunjungan pertama: layar hitam dengan logo JIBO sebagai jendela ke foto di belakangnya,
// lalu kamera masuk lewat huruf I sampai fotonya memenuhi layar.
// Tidak menghalangi klik, dan dilewati kalau pengunjung meminta gerak dikurangi.
const Intro = ({ onOpen }) => {
    const still = useReducedMotion();
    const [playing, setPlaying] = useState(() => !alreadySeen() && !still);
    const [size, setSize] = useState(null);
    const zoomRef = useRef(null);
    const letterRefs = useRef([]);
    const open = useRef(onOpen);
    open.current = onOpen;

    useLayoutEffect(() => {
        if (playing) setSize([document.documentElement.clientWidth, window.innerHeight]);
        else open.current();
    }, [playing]);

    useEffect(() => {
        if (!playing || !size) return undefined;
        const [w, h] = size;
        const from = Math.min(w * 0.76, 1080) / WIDTH;
        const to = ((w + h * LEAN) / I_WIDTH) * 1.2;
        let opened = false;

        const draw = (t) => {
            letterRefs.current.forEach((letter, i) => {
                const away = 1 - slide(part(t, 0.02 + i * 0.045, 0.34 + i * 0.045));
                const side = i % 2 ? -1 : 1;
                letter?.setAttribute('transform', `translate(${-side * away * HEIGHT * LEAN * 1.05} ${side * away * HEIGHT * 1.05})`);
            });
            const p = dive(part(t, 0.5, 1));
            const scale = from * (to / from) ** p;
            const aim = Math.min(1, p * 2.2);
            zoomRef.current?.setAttribute(
                'transform',
                `translate(${w / 2} ${h / 2}) scale(${scale}) translate(${-mix(WIDTH / 2, I_CENTER[0], aim)} ${-mix(HEIGHT / 2, I_CENTER[1], aim)})`,
            );
            if (!opened && t > 0.8) {
                opened = true;
                open.current();
            }
        };

        draw(0);
        const run = animate(0, 1, { duration: 2.3, ease: 'linear', onUpdate: draw });
        run.then(() => {
            try { sessionStorage.setItem(KEY, '1'); } catch { /* mode privat */ }
            setPlaying(false);
        });
        return () => run.stop();
    }, [playing, size]);

    if (!playing) return null;
    if (!size) return createPortal(<div aria-hidden="true" className="fixed inset-0 z-[60] bg-ink" />, document.body);
    const [w, h] = size;

    // Ditaruh langsung di <body> supaya menutupi kepala halaman juga
    return createPortal(
        <svg aria-hidden="true" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" className="pointer-events-none fixed inset-0 z-[60] h-full w-full">
            <defs>
                <clipPath id="intro-band"><rect x="-200" y="0" width={WIDTH + 400} height={HEIGHT} /></clipPath>
                <mask id="intro-window" maskUnits="userSpaceOnUse" x="0" y="0" width={w} height={h}>
                    <rect width={w} height={h} fill="#fff" />
                    <g ref={zoomRef}>
                        <g clipPath="url(#intro-band)">
                            {LETTERS.map((d, i) => (
                                <path key={d} ref={(node) => { letterRefs.current[i] = node; }} d={d} fill="#000" fillRule="evenodd" />
                            ))}
                        </g>
                    </g>
                </mask>
            </defs>
            <rect width={w} height={h} fill="#000" mask="url(#intro-window)" />
        </svg>,
        document.body,
    );
};

export default Intro;
