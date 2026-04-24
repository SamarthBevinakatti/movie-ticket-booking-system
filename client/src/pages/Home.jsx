import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Search, Filter } from 'lucide-react';

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [genre, setGenre] = useState('All');

    useEffect(() => {
        const fetchMovies = async () => {
            const res = await api.get('/movies');
            setMovies(res.data);
        };
        fetchMovies();
    }, []);

    const filteredMovies = movies.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (genre === 'All' || movie.genre === genre)
    );

    const genres = ['All', ...new Set(movies.map(m => m.genre))];

    return (
        <div className="container fade-in">
            <header style={{ padding: '3rem 0', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Your Ultimate Movie Experience</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Book tickets for the latest blockbusters in seconds.</p>
                
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2.5rem', flexWrap: 'wrap' }}>
                    <div className="glass" style={{ display: 'flex', alignItems: 'center', padding: '0.5rem 1.5rem', width: '400px' }}>
                        <Search size={20} color="var(--text-muted)" />
                        <input 
                            type="text" 
                            placeholder="Search movies..." 
                            style={{ background: 'transparent', border: 'none', color: 'white', padding: '0.5rem', outline: 'none', width: '100%' }}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <select 
                        className="glass" 
                        style={{ padding: '0.5rem 1.5rem', background: 'var(--bg-card)', color: 'white', border: 'none', borderRadius: '12px', outline: 'none' }}
                        onChange={(e) => setGenre(e.target.value)}
                    >
                        {genres.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                </div>
            </header>

            <div className="movie-grid">
                {filteredMovies.map(movie => (
                    <Link to={`/movie/${movie._id}`} key={movie._id} className="movie-card">
                        <img src={movie.poster} alt={movie.title} className="movie-poster" />
                        <div className="movie-info">
                            <h3>{movie.title}</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{movie.genre} • {movie.duration} mins</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Home;
