import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

// Isinya bergerak sedikit lebih pelan daripada halaman. `amount` dalam persen dari tingginya.
const Parallax = ({ amount = 9, className = '', children }) => {
    const ref = useRef(null);
    const still = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], still ? ['0%', '0%'] : [`${-amount}%`, `${amount}%`]);
    return (
        <div ref={ref} className={`overflow-hidden ${className}`}>
            <motion.div style={{ y, top: `${-amount}%`, bottom: `${-amount}%` }} className="absolute inset-x-0">
                {children}
            </motion.div>
        </div>
    );
};

export default Parallax;
