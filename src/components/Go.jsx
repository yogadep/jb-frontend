import { Link, NavLink } from 'react-router-dom';

// Tautan antarhalaman. Halaman baru masuk dengan sapuan miring (lihat ::view-transition di index.css);
// browser yang belum mendukungnya langsung berpindah seperti biasa.
export const Go = (props) => <Link viewTransition {...props} />;

export const GoNav = (props) => <NavLink viewTransition {...props} />;
