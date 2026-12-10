import { useRef, useState } from 'react';
import MovieCard from '../components/MovieCard';
import { movies } from '../data/movies';
import styles from './HomePage.module.css';

const movieStatuses = [
  { value: 'NOW_SHOWING', label: 'Đang chiếu' },
  { value: 'COMING_SOON', label: 'Sắp chiếu' },
];

const genres = [...new Set(movies.flatMap((movie) => movie.genres))]
  .sort((first, second) => first.localeCompare(second, 'vi'));

const searchableTitle = (value) => value.toLocaleLowerCase('vi')
  .normalize('NFD')
  .replace(/\p{M}/gu, '')
  .replaceAll('đ', 'd');

export default function HomePage() {
  const [status, setStatus] = useState('NOW_SHOWING');
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const searchInput = useRef(null);
  const keyword = searchableTitle(search.trim());

  const filteredMovies = movies.filter((movie) => (
    movie.status === status
      && (!genre || movie.genres.includes(genre))
      && searchableTitle(movie.title).includes(keyword)
  ));

  const reset = () => {
    setSearch('');
    setGenre('');
    searchInput.current?.focus();
  };

  return (
    <section id="lich-chieu" className={`container page ${styles.catalog}`} aria-labelledby="catalog-title">
      <div className={`section-heading ${styles.catalogHeading}`}>
        <h2 id="catalog-title">Phim tại rạp</h2>
        <div className="segmented" role="group" aria-label="Trạng thái phim">
          {movieStatuses.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={status === value}
              onClick={() => setStatus(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.catalogFilters}>
        <div className="field">
          <label htmlFor="movie-search">Tìm phim</label>
          <input
            ref={searchInput}
            id="movie-search"
            type="search"
            value={search}
            placeholder="Nhập tên phim"
            maxLength={120}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="movie-genre">Thể loại</label>
          <select id="movie-genre" value={genre} onChange={(event) => setGenre(event.target.value)}>
            <option value="">Tất cả thể loại</option>
            {genres.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </div>
        {(search || genre) && (
          <button type="button" className="button button--outline" onClick={reset}>Xóa bộ lọc</button>
        )}
      </div>

      {filteredMovies.length ? (
        <div className={styles.movieGrid}>
          {filteredMovies.map((movie) => <MovieCard key={movie._id} movie={movie} />)}
        </div>
      ) : (
        <p className={styles.catalogEmpty} role="status">Không tìm thấy phim. Hãy thử đổi bộ lọc.</p>
      )}
    </section>
  );
}
