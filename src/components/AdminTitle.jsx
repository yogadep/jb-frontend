import { Link } from 'react-router-dom';

const AdminTitle = ({ title, addLabel, addTo }) => (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="t-md">{title}</h1>
        {addTo && <Link to={addTo} className="btn-ink">{addLabel}</Link>}
    </div>
);

export default AdminTitle;
