import { useRef } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import { movies } from '../data/movies';
import styles from './HomePage.module.css';

const movieStatuses = [
  { value: 'NOW_SHOWING', label: 'Đang chiếu' },
  { value: 'COMING_SOON', label: 'Sắp chiếu' },
];

const genres = [...new Set(movies.flatMap((movie) => movie.genres))]
  .sort((first, second) => first.localeCompare(second, 'vi'));

const defaultStatus = movieStatuses[0].value;
const maxSearchLength = 120;

const normalizeSearch = (value) => value.toLocaleLowerCase('vi')
  .normalize('NFD')
  .replace(/\p{M}/gu, '')
  .replaceAll('đ', 'd')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim();

const movieTitles = new Map(movies.map((movie) => [movie._id, normalizeSearch(movie.title)]));

export default function HomePage() {
  const [params] = useSearchParams();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const searchInput = useRef(null);

  const requestedStatus = params.get('status');
  const status = movieStatuses.some(({ value }) => value === requestedStatus) ? requestedStatus : defaultStatus;
  const search = (params.get('search') ?? '').slice(0, maxSearchLength);
  const requestedGenre = params.get('genre');
  const genre = genres.includes(requestedGenre) ? requestedGenre : '';
  const keywords = normalizeSearch(search).split(' ').filter(Boolean);

  const filteredMovies = movies.filter((movie) => (
    movie.status === status
      && (!genre || movie.genres.includes(genre))
      && keywords.every((keyword) => movieTitles.get(movie._id).includes(keyword))
  ));

  const updateFilters = (filters, replace = false) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(filters)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    if (next.toString() !== params.toString()) {
      navigate({ search: next.toString(), hash }, { replace });
    }
  };

  const reset = () => {
    updateFilters({ search: '', genre: '' });
    searchInput.current?.focus();
  };

  return (
    <section id="lich-chieu" className={`container page ${styles.catalog}`} aria-labelledby="catalog-title" tabIndex={-1}>
      <div className={`section-heading ${styles.catalogHeading}`}>
        <h2 id="catalog-title">Phim tại rạp</h2>
        <div className="segmented" role="group" aria-label="Trạng thái phim">
          {movieStatuses.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={status === value}
              onClick={() => updateFilters({ status: value === defaultStatus ? '' : value })}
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
            maxLength={maxSearchLength}
            onChange={(event) => updateFilters({ search: event.target.value }, true)}
          />
        </div>
        <div className="field">
          <label htmlFor="movie-genre">Thể loại</label>
          <select id="movie-genre" value={genre} onChange={(event) => updateFilters({ genre: event.target.value })}>
            <option value="">Tất cả thể loại</option>
            {genres.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </div>
        {(search || genre) && (
          <button type="button" className="button button--outline" onClick={reset}>Xóa bộ lọc</button>
        )}
      </div>

      <div className={filteredMovies.length ? undefined : styles.catalogEmpty}>
        <p className={styles.resultSummary} role="status" aria-atomic="true">
          {filteredMovies.length ? filteredMovies.length + ' phim' : 'Không tìm thấy phim'}
        </p>
        {filteredMovies.length ? (
          <div className={styles.movieGrid}>
            {filteredMovies.map((movie) => <MovieCard key={movie._id} movie={movie} />)}
          </div>
        ) : (
          <p>Thử đổi từ khóa, chọn trạng thái khác hoặc xóa bộ lọc.</p>
        )}
      </div>
    </section>
  );
}
