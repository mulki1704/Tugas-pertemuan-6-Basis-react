import foto from "./assets/1.PNG";
import "./index.css";

export default function App() {
  const name = "Muhammad Mulqi Sapi'i";
  const pekerjaan = "Digital Marketing";
  const tanggalLahir = "17 April 2005";
  const age = 20;

  function show() {
    alert("Zodiak saya Aries");
  }

  const movies = [
    {
      title: "Interstellar",
      director: "Christopher Nolan",
      image:
        "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_UF1000,1000_QL80_.jpg",
    },
    {
      title: "Avengers: Endgame",
      director: "Anthony Russo, Joe Russo",
      image:
        "https://m.media-amazon.com/images/I/81ExhpBEbHL.jpg",
    },
    {
      title: "Spider-Man: No Way Home",
      director: "Jon Watts",
      image:
        "https://upload.wikimedia.org/wikipedia/en/0/00/Spider-Man_No_Way_Home_poster.jpg",
    },
  ];

  return (
    <div className="container">
      <h1>Perkenalan Diri</h1>

      <div className="profile-container">
        <img
          src={foto}
          alt="Foto Saya"
          width={300}
          className="profile-image"
        />

        <div className="profile-text">
          <h2>Hello nama saya {name}</h2>
          <h2>Pekerjaan saya : {pekerjaan}</h2>
          <h2>Tanggal Lahir saya : {tanggalLahir}</h2>
          <h2>Umur saya {age} Tahun</h2>

          <button onClick={show}>Zodiak</button>
        </div>
      </div>

      <h2 className="film-title">Film Favorite</h2>

      <div className="movie-container">
        {movies.map((movie) => {
          return (
            <div className="movie-card" key={movie.title}>
              <img
                src={movie.image}
                alt={movie.title}
                width={200}
                height={300}
                className="movie-image"
              />

              <h3>{movie.title}</h3>
              <p>{movie.director}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}