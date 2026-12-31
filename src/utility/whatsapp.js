// wa.me hanya menerima nomor dengan kode negara: 0878… → 62878…
export const toWaNumber = (number) => {
    const digits = number.replace(/\D/g, '');
    if (digits.startsWith('62')) return digits;
    return `62${digits.replace(/^0/, '')}`;
};

export const waLink = (number, text) =>
    `https://wa.me/${toWaNumber(number)}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
