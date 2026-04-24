import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { MapPin, Clock } from 'lucide-react';

const ShowTimings = () => {
    const { movieId } = useParams();
    const [movie, setMovie] = useState(null);
    const [shows, setShows] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const movieRes = await api.get(`/movies/${movieId}`);
            const showsRes = await api.get(`/shows/movie/${movieId}`);
            setMovie(movieRes.data);
            setShows(showsRes.data);
        };
        fetchData();
    }, [movieId]);

    if (!movie) return <div className="container">Loading...</div>;

    // Group shows by theatre
    const groupedShows = shows.reduce((acc, show) => {
        const theatreId = show.theatreId._id;
        if (!acc[theatreId]) {
            acc[theatreId] = {
                name: show.theatreId.name,
                location: show.theatreId.location,
                times: []
            };
        }
        acc[theatreId].times.push(show);
        return acc;
    }, {});

    return (
        <div className="container fade-in" style={{ padding: '4rem 2rem' }}>
            <h1 style={{ marginBottom: '3rem' }}>Show Timings for <span style={{ color: 'var(--primary)' }}>{movie.title}</span></h1>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {Object.values(groupedShows).length > 0 ? Object.values(groupedShows).map((theatre, index) => (
                    <div key={index} className="glass" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
                            <div>
                                <h2 style={{ fontSize: '1.5rem' }}>{theatre.name}</h2>
                                <p style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                                    <MapPin size={16} /> {theatre.location}
                                </p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            {theatre.times.map(show => (
                                <Link 
                                    to={`/booking/${show._id}`} 
                                    key={show._id} 
                                    className="btn" 
                                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--primary)', color: 'var(--primary)', padding: '0.5rem 2rem' }}
                                >
                                    <Clock size={16} /> {new Date(show.showTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </Link>
                            ))}
                        </div>
                    </div>
                )) : (
                    <div className="glass" style={{ padding: '3rem', textAlign: 'center' }}>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>No shows available for this movie yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ShowTimings;
