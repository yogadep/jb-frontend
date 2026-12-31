const Notice = ({ tone = 'error', children }) =>
    children ? (
        <p role={tone === 'error' ? 'alert' : 'status'} className={`px-4 py-3 font-medium ${tone === 'error' ? 'bg-danger text-white' : 'bg-ink text-white'}`}>
            {children}
        </p>
    ) : null;

export default Notice;
