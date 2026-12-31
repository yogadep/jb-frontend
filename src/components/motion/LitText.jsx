import { Fragment, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

const Word = ({ progress, from, to, children }) => {
    const opacity = useTransform(progress, [from, to], [0.16, 1]);
    return <motion.span style={{ opacity }}>{children}</motion.span>;
};

const OFFSET = ['start 0.88', 'end 0.55'];

// Paragraf yang kata-katanya menyala satu per satu mengikuti guliran layar.
// `offset`: posisi paragraf di layar saat kata pertama mulai menyala dan saat kata terakhir selesai.
const LitText = ({ children, className = '', offset = OFFSET }) => {
    const ref = useRef(null);
    const still = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset });
    const words = children.split(' ');

    return (
        <p ref={ref} className={className}>
            {still ? children : words.map((word, i) => (
                <Fragment key={i}>
                    <Word progress={scrollYProgress} from={i / words.length} to={(i + 2) / (words.length + 1)}>{word}</Word>
                    {' '}
                </Fragment>
            ))}
        </p>
    );
};

export default LitText;
