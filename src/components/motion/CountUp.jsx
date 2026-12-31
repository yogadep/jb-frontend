import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

// Angka yang menghitung naik saat pertama kali terlihat
const CountUp = ({ to, suffix = '' }) => {
    const ref = useRef(null);
    const seen = useInView(ref, { once: true, amount: 0.6 });
    const still = useReducedMotion();

    useEffect(() => {
        if (still) return undefined;
        const node = ref.current;
        if (!seen) {
            node.textContent = `0${suffix}`;
            return undefined;
        }
        const run = animate(0, to, {
            duration: 1.9,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (value) => { node.textContent = `${Math.round(value)}${suffix}`; },
        });
        return () => run.stop();
    }, [seen, still, to, suffix]);

    return <span ref={ref} className="tabular-nums">{to}{suffix}</span>;
};

export default CountUp;
