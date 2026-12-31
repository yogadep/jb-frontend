import { useRef } from 'react';
import { useInView } from 'motion/react';

// Membuka isinya dari kiri ke kanan dengan tepi miring, sekali, saat pertama kali terlihat.
// `ratio` adalah lebar dibagi tinggi, supaya tepinya selalu 28 derajat.
const Wipe = ({ ratio = 1.5, delay = 0, amount = 0.25, className = '', children }) => {
    const ref = useRef(null);
    const seen = useInView(ref, { once: true, amount });
    return (
        <div ref={ref} className={className}>
            <div className={`wipe size-full ${seen ? 'is-in' : ''}`} style={{ '--slant': `${53.7 / ratio}%`, '--delay': `${delay}ms` }}>
                {children}
            </div>
        </div>
    );
};

export default Wipe;
