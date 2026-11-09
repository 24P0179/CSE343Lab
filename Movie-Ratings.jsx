import { useState } from 'react';

function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState('');
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(5);

  function addMovie() {
    if (title.trim() === '') return;

    const newMovie = {
      id: Date.now(),
      title: title,
      review: review,
      rating: rating,
    };

    setTitle('');
    setReview('');
    setRating(5);

    setMovies([...movies, newMovie]);
  }

  function removeMovie(id) {
    setMovies(movies.filter((movie) => movie.id !== id));
  }

  return (
    <div>
      <h1>Movie ratings</h1>

      <input
        placeholder="Movie title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <textarea
        placeholder="Your review"
        value={review}
        onChange={(e) => setReview(e.target.value)}
      />

      <br />
      <br />

      <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
      >
        <option value={1}>1 Star</option>
        <option value={2}>2 Stars</option>
        <option value={3}>3 Stars</option>
        <option value={4}>4 Stars</option>
        <option value={5}>5 Stars</option>
      </select>

      <br />
      <br />

      <button onClick={addMovie}>Add Movie</button>

      <br />
      <br />

      {movies.length > 0 ? <h2>My Movies</h2> : <div />}

      {movies.map((movie) => (
        <div>
          <h3>{movie.title}</h3>
          <p>{'⭐'.repeat(movie.rating)}</p>
          <p>{movie.review}</p>

          <button onClick={() => removeMovie(movie.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}

export default App;
