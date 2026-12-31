import craft from '../assets/site/logo-craft.svg';
import { LETTERS, LOGO_BOX, UNLIMITED } from './logoPaths.js';

const Logo = ({ kind = 'jibo', className = '' }) => {
    if (kind === 'craft') {
        return <span role="img" aria-label="Jibo Craft" className={`logo-craft ${className}`} style={{ '--logo': `url("${craft}")` }} />;
    }
    return (
        <svg viewBox={LOGO_BOX} role="img" aria-label="JIBO UNLIMITED" fill="currentColor" className={`w-auto ${className}`}>
            <path fillRule="evenodd" d={`${LETTERS.join('')}${UNLIMITED}`} />
        </svg>
    );
};

export default Logo;
