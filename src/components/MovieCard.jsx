import styles from './MovieCard.module.css';

const dateFormat = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh',
  dateStyle: 'medium',
});

export default function MovieCard({ movie }) {
  const { title, posterUrl, genres, duration, status, releaseDate } = movie;

  return (
    <article className={styles.movieCard}>
      {posterUrl && (
        <div className={styles.posterFrame}>
          <img
            className={styles.poster}
            src={posterUrl}
            alt=""
            loading="lazy"
            decoding="async"
            onError={(event) => { event.currentTarget.hidden = true; }}
          />
        </div>
      )}
      <div className={styles.movieCardContent}>
        <h3>{title}</h3>
        <p className={styles.movieMeta}>{genres.join(' · ')} <span aria-hidden="true">/</span> {duration} phút</p>
        {status === 'COMING_SOON' && releaseDate && (
          <p className={styles.movieRelease}>
            Chiếu từ <time dateTime={releaseDate}>{dateFormat.format(new Date(releaseDate))}</time>
          </p>
        )}
      </div>
    </article>
  );
}
