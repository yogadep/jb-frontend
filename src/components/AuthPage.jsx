import { PHOTOS } from '../data/photos.js';
import Wipe from './motion/Wipe';
import Words from './motion/Words';
import Picture from './Picture';

// Kerangka halaman masuk dan daftar: form di kiri, foto studio dengan tepi miring di kanan
const AuthPage = ({ title, children }) => (
    <div className="relative overflow-hidden">
        <div className="auth-photo hidden lg:block">
            <Wipe ratio={1} amount={0.05} className="size-full"><Picture photo={PHOTOS.step1} sizes="70vw" className="size-full" style={{ objectPosition: '100% 50%' }} /></Wipe>
        </div>
        <div className="page relative py-14 lg:min-h-[calc(100svh-var(--header))] lg:py-24">
            <Words as="h1" className="t-lg mb-10">{title}</Words>
            <div className="max-w-md">{children}</div>
        </div>
    </div>
);

export default AuthPage;
