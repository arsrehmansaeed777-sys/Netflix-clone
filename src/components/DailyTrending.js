import React from 'react';
import MovieRow from './MovieRow';
import kp4 from '../imags/kp4.jpg';
import ai from '../imags/ai.jpg';
import D2 from '../imags/D2.jpg';
import snwh from '../imags/snwh.jpg';

const DailyTrending = () => {
  // Sample movie data - in real app, this would come from an API
  const trendingMovies = [
    {
      poster: kp4,
      title: "Avengers: Endgame"
    },
    {
      poster: ai,
      title: "Avengers: Infinity War"
    },
    {
      poster: D2,
      title: "Spider-Man: No Way Home"
    },
    {
      poster: snwh,
      title: "Black Panther"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",
      title: "Black Widow"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/q6725aR8Zs4IwGMXzZT8aC8lh41.jpg",
      title: "Guardians of the Galaxy"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/3kcEGnYBHDeqmdYf8ZRbKdfmlUy.jpg",
      title: "Doctor Strange"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/2CAL2433ZeIihfX1Hb2139CX0pW.jpg",
      title: "Iron Man"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/vSNxAJTlD0r02V9sPYpOjqDZXUK.jpg",
      title: "Captain America"
    },
    
  ];

  const popularMovies = [
    {
      poster: "https://image.tmdb.org/t/p/w500/8c4a8kE7PizaGQQnditMmI1xbRp.jpg",
      title: "The Batman"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
      title: "Spider-Man: Into the Spider-Verse"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
      title: "Spider-Man: Across the Spider-Verse"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/AcKVlWaNVVVFQwro3nLXqPljcYA.jpg",
      title: "Interstellar"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/sv1xJUazXeYqALzczSZ3O6nkH75.jpg",
      title: "John Wick"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
      title: "Dune"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
      title: "Avatar"
    },
    
    {
      poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
      title: "Barbie"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/kSf9svfL2WrKeuK8W08xeR5lTn8.jpg",
      title: "The Super Mario Bros. Movie"
    }
  ];

  const netflixOriginals = [
    {
      poster: "https://image.tmdb.org/t/p/w500/dB6Krk806zeqd0YNp2gQZqrC8Zk.jpg",
      title: "Stranger Things"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg",
      title: "The Witcher"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/9yxep7oJdkj3Pla9TD9gKflRApY.jpg",
      title: "Wednesday"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/vZ12AMBw2U6nBWCA2F4vKxR1QuU.jpg",
      title: "The Crown"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/rweIrveL43TaxUN0akQEaAXL6x0.jpg",
      title: "Bridgerton"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/6UORivtF6BbgnlYxj6GjbdZ4hZc.jpg",
      title: "The Queen's Gambit"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/34OGjFEbHj0E3lE2w0iTUVq0CBz.jpg",
      title: "Money Heist"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/6kbAMLteGO8yyewYWF6CHcHjXf0.jpg",
      title: "Squid Game"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/vST5H5hq8ZkM6Lqo4SdQAe1cJgx.jpg",
      title: "Dark"
    },
    {
      poster: "https://image.tmdb.org/t/p/w500/6UvLZ6e9aDq15BM6uQPpJfJcskc.jpg",
      title: "Ozark"
    }
  ];

  const styles = {
    dailyTrending: {
      background: '#141414',
      padding: '40px 0',
      marginTop: '-100px',
      position: 'relative',
      zIndex: 2,
    },
    sectionTitle: {
      color: 'white',
      fontSize: '1.8vw',
      fontWeight: '700',
      marginBottom: '20px',
      paddingLeft: '60px',
    }
  };

  return (
    <div style={styles.dailyTrending}>
      <h2 style={styles.sectionTitle}>Trending Now</h2>
      <MovieRow title="Trending Today" movies={trendingMovies} />
      
      <h2 style={styles.sectionTitle}>Popular on Netflix</h2>
      <MovieRow title="What's Popular" movies={popularMovies} />
      
      
    </div>
  );
};

export default DailyTrending;