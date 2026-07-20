import React, { useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import MovieCard from './components/MovieCard.jsx';
import Footer from './components/Footer.jsx';

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const movies = useMemo(
    () => [
      {
        id: 1,
        name: 'Dune: Part Two',
        imdbRating: 8.5,
        releaseDate: '2024-03-01',
        duration: '2h 46m',
        genre: 'Sci-Fi',
        language: 'English',
        hd: true,
        shortDescription:
          'Paul Atreides leads Fremen toward vengeance while navigating political betrayal and cosmic prophecy.',
        poster: 'https://picsum.photos/seed/dune2/300/450',
      },
      {
        id: 2,
        name: 'The Fall Guy',
        imdbRating: 7.0,
        releaseDate: '2024-05-03',
        duration: '2h 0m',
        genre: 'Action Comedy',
        language: 'English',
        hd: true,
        shortDescription:
          'A stuntman turned unlikely hero must outsmart the industry that erased him.',
        poster: 'https://picsum.photos/seed/fallguy/300/450',
      },
      {
        id: 3,
        name: 'Civil War',
        imdbRating: 7.6,
        releaseDate: '2024-04-12',
        duration: '2h 2m',
        genre: 'Thriller',
        language: 'English',
        hd: true,
        shortDescription:
          'A gripping account of frontline journalists and the cost of survival.',
        poster: 'https://picsum.photos/seed/civilwar/300/450',
      },
      {
        id: 4,
        name: 'Godzilla x Kong',
        imdbRating: 6.9,
        releaseDate: '2024-03-29',
        duration: '1h 53m',
        genre: 'Monster',
        language: 'English',
        hd: true,
        shortDescription:
          'Titans clash as a new threat shakes the balance of power in the skies.',
        poster: 'https://picsum.photos/seed/gxk/300/450',
      },
      {
        id: 5,
        name: 'Inside Out 2',
        imdbRating: 7.6,
        releaseDate: '2024-06-14',
        duration: '1h 36m',
        genre: 'Animation',
        language: 'English',
        hd: true,
        shortDescription:
          'Emotions take on new challenges as Riley grows older and life changes fast.',
        poster: 'https://picsum.photos/seed/insideout2/300/450',
      },
      {
        id: 6,
        name: 'Kingdom of the Planet of the Apes',
        imdbRating: 7.2,
        releaseDate: '2024-05-24',
        duration: '2h 23m',
        genre: 'Adventure',
        language: 'English',
        hd: true,
        shortDescription:
          'A new generation of apes navigates a world shaped by bravery and survival.',
        poster: 'https://picsum.photos/seed/apes/300/450',
      },
      {
        id: 7,
        name: 'The Marvels',
        imdbRating: 6.1,
        releaseDate: '2023-11-10',
        duration: '1h 45m',
        genre: 'Superhero',
        language: 'English',
        hd: true,
        shortDescription:
          'Three heroes cross paths across the universe when a cosmic anomaly threatens them all.',
        poster: 'https://picsum.photos/seed/marvels/300/450',
      },
      {
        id: 8,
        name: 'Wonka',
        imdbRating: 7.1,
        releaseDate: '2023-12-15',
        duration: '1h 56m',
        genre: 'Fantasy',
        language: 'English',
        hd: true,
        shortDescription:
          'A prequel story exploring how Willy Wonka became the mastermind of the chocolate world.',
        poster: 'https://picsum.photos/seed/wonka/300/450',
      },
      {
        id: 9,
        name: 'Oppenheimer',
        imdbRating: 8.4,
        releaseDate: '2023-07-21',
        duration: '3h 0m',
        genre: 'Biography',
        language: 'English',
        hd: true,
        shortDescription:
          'The story of J. Robert Oppenheimer and the invention that changed history.',
        poster: 'https://picsum.photos/seed/oppenheimer/300/450',
      },
      {
        id: 10,
        name: 'Barbie',
        imdbRating: 6.9,
        releaseDate: '2023-07-21',
        duration: '1h 54m',
        genre: 'Comedy',
        language: 'English',
        hd: true,
        shortDescription:
          'Barbie and Ken face unexpected turns when they enter the real world.',
        poster: 'https://picsum.photos/seed/barbie/300/450',
      },
      {
        id: 11,
        name: 'The Batman',
        imdbRating: 7.8,
        releaseDate: '2022-03-04',
        duration: '2h 57m',
        genre: 'Crime',
        language: 'English',
        hd: true,
        shortDescription:
          'A noir take on Gotham as the Dark Knight investigates a web of corruption.',
        poster: 'https://picsum.photos/seed/batman/300/450',
      },
      {
        id: 12,
        name: 'Spider-Man: Across the Spider-Verse',
        imdbRating: 8.9,
        releaseDate: '2023-06-02',
        duration: '2h 20m',
        genre: 'Animation',
        language: 'English',
        hd: true,
        shortDescription:
          'Miles Morales catapults into the multiverse where new heroes face rising stakes.',
        poster: 'https://picsum.photos/seed/spiderman/300/450',
      },
    ],
    []
  );

  const filteredMovies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return movies;
    return movies.filter((m) =>
      `${m.name} ${m.genre} ${m.language}`.toLowerCase().includes(q)
    );
  }, [movies, searchQuery]);

  return (
    <div className="appRoot">
      <Navbar
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
      />
      <main className="page">
        <section className="hero">
          <div className="heroOverlay" />
          <div className="heroContent">
            <h1 className="heroTitle">Movie Catalog</h1>
            <p className="heroSubtitle">
              Welcome to your premium OTT movie library &#8212; discover new favorites, binge
              with glassy vibes, and watch in style.
            </p>
            <div className="heroBadges">
              <span className="pill">4K &bull; HDR Inspired</span>
              <span className="pill">Curated Picks</span>
              <span className="pill">Netflix-Style UI</span>
            </div>
          </div>
        </section>
        <section className="welcome">
          <h2 className="welcomeHeading">Available Movies</h2>
          <p className="welcomeDesc">
            Tap &ldquo;Watch&rdquo; to preview a movie entry. Use the search bar to filter by title,
            genre, or language.
          </p>
        </section>
        <section className="gridSection">
          <div className="movieGrid">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;

