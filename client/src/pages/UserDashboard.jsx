import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Ticket, Calendar, MapPin, Clock } from 'lucide-react';

const UserDashboard = () => {
    const { user } = useContext(AuthContext);
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await api.get('/bookings/user');
                setBookings(res.data);
            } catch (err) {
                console.error('Error fetching bookings:', err);
            }
        };
        fetchBookings();
    }, []);

    if (!user) return <div className="container">Please login to view your dashboard.</div>;

    return (
        <div className="container fade-in" style={{ padding: '4rem 2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '4rem' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold' }}>
                    {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div>
                    <h1 style={{ fontSize: '2.5rem' }}>Welcome, {user?.name || 'User'}</h1>
                    <p style={{ color: 'var(--text-muted)' }}>{user?.email || ''} • Member since {new Date(user?.createdAt || Date.now()).getFullYear()}</p>
                </div>
            </div>

            <h2 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}><Ticket /> Your Booking History</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
                {bookings.length > 0 ? bookings.map(booking => (
                    <div key={booking._id} className="glass" style={{ padding: '2rem', display: 'grid', gridTemplateColumns: '150px 1fr 200px', gap: '2rem', alignItems: 'center' }}>
                        <img src={booking.showId?.movieId?.poster} alt={booking.showId?.movieId?.title} style={{ width: '100%', borderRadius: '8px' }} />
                        <div>
                            <h3 style={{ fontSize: '1.8rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>{booking.showId?.movieId?.title}</h3>
                            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', color: 'var(--text-muted)' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><MapPin size={16} /> {booking.showId?.theatreId?.name}</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Calendar size={16} /> {booking.showId?.showTime ? new Date(booking.showId.showTime).toLocaleDateString() : ''}</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={16} /> {booking.showId?.showTime ? new Date(booking.showId.showTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}</span>
                            </div>
                            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                {booking.seats?.map(seat => (
                                    <span key={seat} style={{ background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.8rem', borderRadius: '4px', fontSize: '0.9rem' }}>{seat}</span>
                                ))}
                            </div>
                        </div>
                        <div style={{ textAlign: 'right', borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '2rem' }}>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Amount Paid</p>
                            <h2 style={{ marginTop: '0.5rem' }}>₹{booking.totalAmount}</h2>
                            <p style={{ fontSize: '0.8rem', color: 'var(--accent)', marginTop: '1rem' }}>CONFIRMED</p>
                        </div>
                    </div>
                )) : (
                    <div className="glass" style={{ padding: '4rem', textAlign: 'center' }}>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>You haven't booked any movies yet.</p>
                        <Link to="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>Browse Movies</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserDashboard;
