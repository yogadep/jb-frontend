import { usePageTitle } from '../i18n/useLanguage.js';
import Catalogs from '../sections/Catalogs';
import ContactPanel from '../sections/ContactPanel';
import CraftScene from '../sections/CraftScene';
import Opening from '../sections/Opening';
import Posts from '../sections/Posts';
import Reel from '../sections/Reel';

const Home = () => {
    usePageTitle();
    return (
        <>
            <Opening />
            <Catalogs />
            <Reel />
            <CraftScene />
            <Posts />
            <ContactPanel />
        </>
    );
};

export default Home;
