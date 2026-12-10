const image = (size, file) => `https://image.tmdb.org/t/p/${size}/${file}.jpg`;
export const movies = [
  {
    _id: 'dune', title: 'Dune: Hành Tinh Cát – Phần Hai', genres: ['Khoa học viễn tưởng', 'Phiêu lưu'],
    duration: 167, releaseDate: '2024-03-01', status: 'NOW_SHOWING',
    posterUrl: image('w500', '1pdfLvkbY9ohJlCjQH2CZjjYVvJ'),
  },
  {
    _id: 'interstellar', title: 'Interstellar', genres: ['Khoa học viễn tưởng', 'Phiêu lưu'],
    duration: 169, releaseDate: '2014-11-07', status: 'NOW_SHOWING',
    posterUrl: image('w500', 'gEU2QniE6E77NI6lCU6MxlNBvIx'),
  },
  {
    _id: 'batman', title: 'The Batman', genres: ['Hành động', 'Trinh thám'],
    duration: 176, releaseDate: '2022-03-04', status: 'NOW_SHOWING',
    posterUrl: image('w500', '74xTEgt7R36Fpooo50r9T25onhq'),
  },
  {
    _id: 'inception', title: 'Inception', genres: ['Khoa học viễn tưởng', 'Hành động'],
    duration: 148, releaseDate: '2026-12-17', status: 'COMING_SOON',
    posterUrl: image('w500', 'oYuLEt3zVCKq57qu2F8dT7NIa6f'),
  },
  {
    _id: 'tenet', title: 'Tenet', genres: ['Khoa học viễn tưởng', 'Hành động'],
    duration: 150, releaseDate: '2026-12-24', status: 'COMING_SOON',
    posterUrl: image('w500', 'k68nPLbIST6NP96JmTxmZijEvCA'),
  },
];
