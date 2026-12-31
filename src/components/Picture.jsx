// Foto tetap dari src/data/photos.js. Untuk foto dari API, pakai Photo.jsx.
const Picture = ({ photo, alt = '', sizes = '100vw', eager = false, className = '', style, ...rest }) => (
    <img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        className={`object-cover ${className}`}
        style={{ objectPosition: photo.focus, ...style }}
        {...rest}
    />
);

export default Picture;
