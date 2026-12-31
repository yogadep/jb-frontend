export const translate = (dict, key, vars = {}) => {
    const text = key.split('.').reduce((node, part) => node?.[part], dict);
    if (typeof text !== 'string') return key;
    return text.replace(/\{(\w+)\}/g, (match, name) => vars[name] ?? match);
};
