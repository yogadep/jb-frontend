import { Fragment, useRef } from 'react';
import { useInView } from 'motion/react';

// Judul yang kata-katanya naik berurutan. `start` menahan geraknya sampai waktunya.
const Words = ({ as: Tag = 'h2', children, className = '', delay = 0, start = true, ...rest }) => {
    const ref = useRef(null);
    const seen = useInView(ref, { once: true, amount: 0.3 });
    return (
        <Tag ref={ref} className={`${className} ${seen && start ? 'is-in' : ''}`} style={{ '--delay': `${delay}ms` }} {...rest}>
            {children.split(' ').map((word, i) => (
                <Fragment key={i}>
                    {i > 0 && ' '}
                    <span className="word" style={{ '--i': i }}><span>{word}</span></span>
                </Fragment>
            ))}
        </Tag>
    );
};

export default Words;
