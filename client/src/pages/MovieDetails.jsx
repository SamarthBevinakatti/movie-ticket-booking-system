import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { Clock, Tag, Calendar, Play } from 'lucide-react';

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const res = await api.get(`/movies/${id}`);
                setMovie(res.data);
            } catch (err) {
                navigate('/');
            }
        };
        fetchMovie();
    }, [id]);

    if (!movie) return <div className="container">Loading...</div>;

    return (
        <div className="fade-in">
            <div style={{ 
                height: '60vh', 
                position: 'relative', 
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), var(--bg-dark)), url(${movie.poster})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '0 4rem 4rem 4rem'
            }}>
                <div className="container" style={{ margin: 0 }}>
                    <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>{movie.title}</h1>
                    <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={18} /> {movie.duration} mins</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Tag size={18} /> {movie.genre}</span>
                    </div>
                    <Link to={`/shows/${movie._id}`} className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}>
                        <Calendar size={20} /> Book Tickets
                    </Link>
                </div>
            </div>
            
            <div className="container" style={{ padding: '4rem 2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem' }}>
                    <div>
                        <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>About the Movie</h2>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>{movie.description}</p>
                    </div>
                    <div className="glass" style={{ padding: '2rem' }}>
                        <h3>Movie Details</h3>
                        <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Language</p>
                                <p>English / Hindi</p>
                            </div>
                            <div>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Format</p>
                                <p>2D, 3D, IMAX</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
