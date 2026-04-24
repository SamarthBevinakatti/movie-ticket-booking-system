import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, LogOut, Film } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <Link to="/" className="nav-logo">CINEMA+ HUB</Link>
            
            <div className="nav-links">
                <Link to="/" className="nav-link">Movies</Link>
                {user ? (
                    <>
                        {user.role === 'admin' && <Link to="/admin" className="nav-link">Admin Panel</Link>}
                        <Link to="/dashboard" className="nav-link"><User size={20} /> Profile</Link>
                        <button onClick={handleLogout} className="btn btn-primary" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>
                            <LogOut size={18} /> Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="nav-link">Login</Link>
                        <Link to="/register" className="btn btn-primary">Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
