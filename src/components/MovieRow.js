import React, { useRef, useState } from 'react';

const MovieRow = ({ title, movies }) => {
  const rowRef = useRef(null);
  const [isMoved, setIsMoved] = useState(false);

  const handleClick = (direction) => {
    setIsMoved(true);
    
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth 
        : scrollLeft + clientWidth;
        
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const styles = {
    row: {
      color: 'white',
      marginBottom: '40px',
      padding: '0 60px',
    },
    title: {
      fontSize: '1.4vw',
      fontWeight: '700',
      marginBottom: '20px',
      paddingLeft: '60px',
    },
    rowPosters: {
  display: 'flex',
  alignItems: 'center',
  overflowX: 'scroll',
  overflowY: 'hidden',
  padding: '40px 0',
  scrollBehavior: 'smooth',

  /* Hide scrollbar */
  scrollbarWidth: 'none',        // Firefox
  msOverflowStyle: 'none',        // IE / Edge
},

    rowPostersContainer: {
      display: 'flex',
      gap: '8px',
      padding: '0 60px',
    },
    rowPoster: {
      flex: '0 0 auto',
      borderRadius: '4px',
      transition: 'transform 0.3s ease',
      cursor: 'pointer',
      position: 'relative',
    },
    rowPosterImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      borderRadius: '4px',
    },
    posterWrapper: {
      position: 'relative',
      display: 'inline-block',
    },
    largePoster: {
      width: '200px',
      height: '300px',
    },
    normalPoster: {
      width: '160px',
      height: '240px',
    },
    navButton: {
      position: 'absolute',
      background: 'rgba(0, 0, 0, 0.5)',
      border: 'none',
      color: 'white',
      fontSize: '2rem',
      height: '100%',
      width: '60px',
      cursor: 'pointer',
      zIndex: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: 0,
      transition: 'opacity 0.3s ease',
    },
    leftButton: {
      left: 0,
      overflowY: 'hidden',
      opacity:0.1,
    },
    rightButton: {
      right: 0,
      overflowY: 'hidden',
      opacity:0.1,
    },
    rowHover: {
      '&:hover $navButton': {
        opacity: 1,
      }
    }
  };

  return (
    <div style={styles.row}>
      <h2 style={styles.title}>{title}</h2>
      
      <div style={{ position: 'relative' }}>
        <div 
          style={{ 
            ...styles.navButton, 
            ...styles.leftButton,
            opacity: isMoved ? 1 : 0 
          }}
          onClick={() => handleClick('left')}
        >
          ‹
        </div>
        
        <div 
          ref={rowRef}
          style={styles.rowPosters}
        >
          <div style={styles.rowPostersContainer}>
            {movies.map((movie, index) => (
              <div 
                key={index} 
                style={{
                  ...styles.posterWrapper,
                  ...styles.normalPoster
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.08)';
                  e.currentTarget.style.zIndex = '2';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.zIndex = '1';
                }}
              >
                <div style={styles.rowPoster}>
                  <img 
                    src={movie.poster} 
                    alt={movie.title}
                    style={styles.rowPosterImg}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div 
          style={{ 
            ...styles.navButton, 
            ...styles.rightButton,
            opacity: 0 
          }}
          onClick={() => handleClick('right')}
        >
          ›
        </div>
      </div>
    </div>
  );
};

export default MovieRow;