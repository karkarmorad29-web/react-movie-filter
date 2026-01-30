import { useState } from 'react'
import { useEffect } from 'react'
import './index.css'


const initialMovies = [
  { title: 'Inception', genre: 'Fantascienza' },
  { title: 'Il Padrino', genre: 'Thriller' },
  { title: 'Titanic', genre: 'Romantico' },
  { title: 'Batman', genre: 'Azione' },
  { title: 'Interstellar', genre: 'Fantascienza' },
  { title: 'Pulp Fiction', genre: 'Thriller' },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [filteredMovies, setFilteredMovies] = useState(initialMovies);
  const [genre, setGenre] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Stati per il form bonus
  const [newTitle, setNewTitle] = useState('');
  const [newGenre, setNewGenre] = useState('');

  // Logica di filtraggio dinamico (Genere + Ricerca Titolo)
  useEffect(() => {
    let result = movies;

    if (genre) {
      result = result.filter(movie => movie.genre === genre);
    }

    if (searchTerm) {
      result = result.filter(movie =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredMovies(result);
  }, [genre, searchTerm, movies]);

  // Gestione aggiunta nuovo film (Bonus)
  const handleAddMovie = (e) => {
    e.preventDefault();
    if (newTitle && newGenre) {
      const newMovie = { title: newTitle, genre: newGenre };
      setMovies([...movies, newMovie]);
      setNewTitle('');
      setNewGenre('');
    }
  };

  // Ottieni generi unici per la select
  const genres = [...new Set(initialMovies.map(m => m.genre))];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Lista Film</h1>

      {/* Sezione Filtri */}
      <div style={{ marginBottom: '20px' }}>
        <select onChange={(e) => setGenre(e.target.value)} value={genre}>
          <option value="">Tutti i generi</option>
          {genres.map(g => <option key={g} value={g}>{g}</option>)}
        </select>

        <input
          type="text"
          placeholder="Cerca per titolo..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ marginLeft: '10px' }}
        />
      </div>

      {/* Form Aggiunta Film (Bonus) */}
      <form onSubmit={handleAddMovie} style={{ marginBottom: '20px' }}>
        <input type="text" placeholder="Titolo" value={newTitle} onChange={e => setNewTitle(e.target.value)} />
        <input type="text" placeholder="Genere" value={newGenre} onChange={e => setNewGenre(e.target.value)} />
        <button type="submit">Aggiungi Film</button>
      </form>

      {/* Lista Film */}
      <ul>
        {filteredMovies.map((movie, index) => (
          <li key={index}>{movie.title} - <strong>{movie.genre}</strong></li>
        ))}
      </ul>
      {filteredMovies.length === 0 && <p>Nessun film trovato.</p>}
    </div>
  );
}

export default App;



