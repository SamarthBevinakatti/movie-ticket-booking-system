import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { ShoppingCart, CheckCircle } from 'lucide-react';

const SeatBooking = () => {
    const { showId } = useParams();
    const { user } = useContext(AuthContext);
    const [show, setShow] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchShow = async () => {
            const res = await api.get(`/shows/${showId}`);
            setShow(res.data);
        };
        fetchShow();
    }, [showId]);

    const handleSeatClick = (seat) => {
        if (show.seatsBooked.includes(seat)) return;
        
        if (selectedSeats.includes(seat)) {
            setSelectedSeats(selectedSeats.filter(s => s !== seat));
        } else {
            setSelectedSeats([...selectedSeats, seat]);
        }
    };

    const handleBooking = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        if (selectedSeats.length === 0) return;

        setLoading(true);
        try {
            await api.post('/bookings', {
                showId,
                seats: selectedSeats,
                totalAmount: selectedSeats.length * 250 // Example price
            });
            alert('Booking Successful!');
            navigate('/dashboard');
        } catch (err) {
            alert(err.response?.data?.message || 'Booking failed');
        } finally {
            setLoading(false);
        }
    };

    if (!show) return <div className="container">Loading...</div>;

    const seats = Array.from({ length: 100 }, (_, i) => {
        const row = String.fromCharCode(65 + Math.floor(i / 10));
        const num = (i % 10) + 1;
        return `${row}${num}`;
    });

    return (
        <div className="container fade-in" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
            <h1>Select Your Seats</h1>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>{show.movieId.title} • {show.theatreId.name}</p>

            <div style={{ margin: '3rem 0' }}>
                <div style={{ width: '80%', height: '10px', background: 'rgba(255,255,255,0.2)', margin: '0 auto 4rem auto', borderRadius: '50% 50% 0 0', boxShadow: '0 10px 20px rgba(255,255,255,0.1)' }}></div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>SCREEN THIS WAY</p>
                
                <div className="seat-grid">
                    {seats.map(seat => {
                        const isBooked = show.seatsBooked.includes(seat);
                        const isSelected = selectedSeats.includes(seat);
                        return (
                            <div 
                                key={seat} 
                                className={`seat ${isBooked ? 'booked' : isSelected ? 'selected' : 'available'}`}
                                onClick={() => handleSeatClick(seat)}
                                title={seat}
                            >
                                {seat}
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="glass" style={{ maxWidth: '600px', margin: '2rem auto', padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ textAlign: 'left' }}>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Selected Seats ({selectedSeats.length})</p>
                    <h3 style={{ marginTop: '0.5rem' }}>{selectedSeats.join(', ') || 'None'}</h3>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Total Amount</p>
                    <h2 style={{ color: 'var(--primary)', marginTop: '0.5rem' }}>₹{selectedSeats.length * 250}</h2>
                </div>
            </div>

            <button 
                className="btn btn-primary" 
                style={{ padding: '1rem 4rem', fontSize: '1.1rem', marginTop: '1rem' }}
                disabled={selectedSeats.length === 0 || loading}
                onClick={handleBooking}
            >
                {loading ? 'Processing...' : <><ShoppingCart size={20} /> Confirm Booking</>}
            </button>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '3rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div className="seat available" style={{ width: '20px', height: '20px' }}></div> <span>Available</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div className="seat selected" style={{ width: '20px', height: '20px' }}></div> <span>Selected</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div className="seat booked" style={{ width: '20px', height: '20px' }}></div> <span>Booked</span>
                </div>
            </div>
        </div>
    );
};

export default SeatBooking;
