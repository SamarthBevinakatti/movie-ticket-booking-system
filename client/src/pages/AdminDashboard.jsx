import { useState, useEffect } from 'react';
import api from '../services/api';
import { LayoutDashboard, Film, MapPin, Calendar, Plus, Trash2 } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [movies, setMovies] = useState([]);
    const [theatres, setTheatres] = useState([]);
    const [shows, setShows] = useState([]);
    const [bookings, setBookings] = useState([]);

    // Form states
    const [newMovie, setNewMovie] = useState({ title: '', description: '', duration: '', genre: '', poster: '' });
    const [newTheatre, setNewTheatre] = useState({ name: '', location: '' });
    const [newShow, setNewShow] = useState({ movieId: '', theatreId: '', showTime: '', totalSeats: 100 });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [mRes, tRes, bRes] = await Promise.all([
                api.get('/movies'),
                api.get('/theatres'),
                api.get('/bookings/all')
            ]);
            setMovies(mRes.data);
            setTheatres(tRes.data);
            setBookings(bRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddMovie = async (e) => {
        e.preventDefault();
        await api.post('/movies', newMovie);
        setNewMovie({ title: '', description: '', duration: '', genre: '', poster: '' });
        fetchData();
    };

    const handleAddTheatre = async (e) => {
        e.preventDefault();
        await api.post('/theatres', newTheatre);
        setNewTheatre({ name: '', location: '' });
        fetchData();
    };

    const handleAddShow = async (e) => {
        e.preventDefault();
        await api.post('/shows', newShow);
        setNewShow({ movieId: '', theatreId: '', showTime: '', totalSeats: 100 });
        fetchData();
    };

    const handleDeleteMovie = async (id) => {
        await api.delete(`/movies/${id}`);
        fetchData();
    };

    const chartData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Bookings',
            data: [12, 19, 3, 5, 2, 3, 15],
            backgroundColor: 'rgba(229, 9, 20, 0.6)',
            borderColor: 'var(--primary)',
            borderWidth: 1,
        }]
    };

    return (
        <div className="container fade-in" style={{ padding: '4rem 2rem', display: 'grid', gridTemplateColumns: '250px 1fr', gap: '4rem' }}>
            <aside className="glass" style={{ padding: '2rem', height: 'fit-content', position: 'sticky', top: '120px' }}>
                <h2 style={{ marginBottom: '2rem', fontSize: '1.2rem', opacity: 0.5 }}>ADMIN MENU</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <button onClick={() => setActiveTab('dashboard')} className={`btn ${activeTab === 'dashboard' ? 'btn-primary' : ''}`} style={{ justifyContent: 'flex-start', background: activeTab === 'dashboard' ? '' : 'transparent' }}>
                        <LayoutDashboard size={20} /> Dashboard
                    </button>
                    <button onClick={() => setActiveTab('movies')} className={`btn ${activeTab === 'movies' ? 'btn-primary' : ''}`} style={{ justifyContent: 'flex-start', background: activeTab === 'movies' ? '' : 'transparent' }}>
                        <Film size={20} /> Movies
                    </button>
                    <button onClick={() => setActiveTab('theatres')} className={`btn ${activeTab === 'theatres' ? 'btn-primary' : ''}`} style={{ justifyContent: 'flex-start', background: activeTab === 'theatres' ? '' : 'transparent' }}>
                        <MapPin size={20} /> Theatres
                    </button>
                    <button onClick={() => setActiveTab('shows')} className={`btn ${activeTab === 'shows' ? 'btn-primary' : ''}`} style={{ justifyContent: 'flex-start', background: activeTab === 'shows' ? '' : 'transparent' }}>
                        <Calendar size={20} /> Shows
                    </button>
                </div>
            </aside>

            <main>
                {activeTab === 'dashboard' && (
                    <div>
                        <h1 style={{ marginBottom: '2rem' }}>Admin Dashboard</h1>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '4rem' }}>
                            <div className="glass" style={{ padding: '2rem' }}>
                                <p style={{ color: 'var(--text-muted)' }}>Total Movies</p>
                                <h2 style={{ fontSize: '3rem' }}>{movies.length}</h2>
                            </div>
                            <div className="glass" style={{ padding: '2rem' }}>
                                <p style={{ color: 'var(--text-muted)' }}>Total Bookings</p>
                                <h2 style={{ fontSize: '3rem' }}>{bookings.length}</h2>
                            </div>
                            <div className="glass" style={{ padding: '2rem' }}>
                                <p style={{ color: 'var(--text-muted)' }}>Revenue</p>
                                <h2 style={{ fontSize: '3rem' }}>₹{bookings.reduce((acc, b) => acc + b.totalAmount, 0)}</h2>
                            </div>
                        </div>
                        <div className="glass" style={{ padding: '2rem' }}>
                            <h3>Booking Analytics</h3>
                            <div style={{ marginTop: '2rem', height: '300px' }}>
                                <Bar data={chartData} options={{ maintainAspectRatio: false, scales: { y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.1)' } }, x: { grid: { display: false } } } }} />
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'movies' && (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h1>Manage Movies</h1>
                        </div>
                        <form className="glass" style={{ padding: '2rem', marginBottom: '3rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} onSubmit={handleAddMovie}>
                            <input type="text" placeholder="Title" className="glass" style={{ padding: '0.8rem', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} onChange={e => setNewMovie({...newMovie, title: e.target.value})} value={newMovie.title} required />
                            <input type="text" placeholder="Genre" className="glass" style={{ padding: '0.8rem', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} onChange={e => setNewMovie({...newMovie, genre: e.target.value})} value={newMovie.genre} required />
                            <input type="number" placeholder="Duration (mins)" className="glass" style={{ padding: '0.8rem', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} onChange={e => setNewMovie({...newMovie, duration: e.target.value})} value={newMovie.duration} required />
                            <input type="text" placeholder="Poster URL" className="glass" style={{ padding: '0.8rem', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} onChange={e => setNewMovie({...newMovie, poster: e.target.value})} value={newMovie.poster} required />
                            <textarea placeholder="Description" className="glass" style={{ padding: '0.8rem', color: 'white', gridColumn: 'span 2', border: '1px solid rgba(255,255,255,0.1)' }} onChange={e => setNewMovie({...newMovie, description: e.target.value})} value={newMovie.description} required />
                            <button type="submit" className="btn btn-primary" style={{ gridColumn: 'span 2' }}><Plus size={20} /> Add Movie</button>
                        </form>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {movies.map(movie => (
                                <div key={movie._id} className="glass" style={{ padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                        <img src={movie.poster} style={{ width: '40px', height: '60px', borderRadius: '4px' }} />
                                        <h3>{movie.title}</h3>
                                    </div>
                                    <button onClick={() => handleDeleteMovie(movie._id)} style={{ background: 'transparent', color: '#ff4d4d' }}><Trash2 size={20} /></button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'theatres' && (
                    <div>
                        <h1>Manage Theatres</h1>
                        <form className="glass" style={{ padding: '2rem', margin: '2rem 0', display: 'flex', gap: '1rem' }} onSubmit={handleAddTheatre}>
                            <input type="text" placeholder="Theatre Name" className="glass" style={{ padding: '0.8rem', color: 'white', flex: 1 }} onChange={e => setNewTheatre({...newTheatre, name: e.target.value})} value={newTheatre.name} required />
                            <input type="text" placeholder="Location" className="glass" style={{ padding: '0.8rem', color: 'white', flex: 1 }} onChange={e => setNewTheatre({...newTheatre, location: e.target.value})} value={newTheatre.location} required />
                            <button type="submit" className="btn btn-primary"><Plus size={20} /> Add Theatre</button>
                        </form>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {theatres.map(t => (
                                <div key={t._id} className="glass" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
                                    <div>
                                        <h3>{t.name}</h3>
                                        <p style={{ color: 'var(--text-muted)' }}>{t.location}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'shows' && (
                    <div>
                        <h1>Schedule Shows</h1>
                        <form className="glass" style={{ padding: '2rem', margin: '2rem 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} onSubmit={handleAddShow}>
                            <select className="glass" style={{ padding: '0.8rem', color: 'white' }} onChange={e => setNewShow({...newShow, movieId: e.target.value})} value={newShow.movieId} required>
                                <option value="">Select Movie</option>
                                {movies.map(m => <option key={m._id} value={m._id} style={{ background: 'var(--bg-card)' }}>{m.title}</option>)}
                            </select>
                            <select className="glass" style={{ padding: '0.8rem', color: 'white' }} onChange={e => setNewShow({...newShow, theatreId: e.target.value})} value={newShow.theatreId} required>
                                <option value="">Select Theatre</option>
                                {theatres.map(t => <option key={t._id} value={t._id} style={{ background: 'var(--bg-card)' }}>{t.name}</option>)}
                            </select>
                            <input type="datetime-local" className="glass" style={{ padding: '0.8rem', color: 'white' }} onChange={e => setNewShow({...newShow, showTime: e.target.value})} value={newShow.showTime} required />
                            <input type="number" placeholder="Total Seats" className="glass" style={{ padding: '0.8rem', color: 'white' }} onChange={e => setNewShow({...newShow, totalSeats: e.target.value})} value={newShow.totalSeats} required />
                            <button type="submit" className="btn btn-primary" style={{ gridColumn: 'span 2' }}><Plus size={20} /> Create Show</button>
                        </form>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminDashboard;
