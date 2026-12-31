import { flushSync } from 'react-dom';

let current = null;

// Menjalankan perubahan tampilan di dalam View Transition kalau browsernya mendukung.
// `kind` dibaca CSS lewat html[data-move] untuk memilih gerakannya.
export const move = (kind, update, done = () => {}) => {
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        update();
        done();
        return;
    }
    const root = document.documentElement;
    root.dataset.move = kind;
    const transition = document.startViewTransition(() => flushSync(update));
    current = transition;
    transition.finished.finally(() => {
        done();
        if (current === transition) delete root.dataset.move;
    });
};
