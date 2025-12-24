import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.pageYOffset > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const styles = {
    header: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      width: '100%',
      padding: '20px 4%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 1000,
      transition: 'all 0.3s ease',
      backgroundColor: isScrolled ? '#141414' : 'transparent',
      backgroundImage: isScrolled ? 'none' : 'linear-gradient(to bottom, rgba(0,0,0,0.7) 10%, rgba(0,0,0,0))',
      boxSizing: 'border-box',
    },
    left: {
      display: 'flex',
      alignItems: 'center',
      flex: 1,
    },
    logo: {
      height: '30px',
      marginRight: '25px',
      cursor: 'pointer',
    },
    nav: {
      display: 'flex',
      gap: '18px',
      '@media (max-width: 768px)': {
        display: 'none',
      }
    },
    navLink: {
      color: 'white',
      textDecoration: 'none',
      fontSize: '14px',
      transition: 'color 0.3s',
      fontWeight: '400',
      cursor: 'pointer',
    },
    right: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      flexShrink: 0,
    },
    languageSelector: {
      background: 'transparent',
      color: 'white',
      border: '1px solid #aaa',
      padding: '6px 10px 6px 25px',
      borderRadius: '2px',
      fontSize: '14px',
      fontWeight: '400',
      cursor: 'pointer',
      position: 'relative',
      appearance: 'none',
      backgroundImage: `url("data:image/svg+xml;charset=US-ASCII,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 5'><path fill='%23ffffff' d='M2 0L0 2h4zm0 5L0 3h4z'/></svg>")`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'left 8px center',
      backgroundSize: '10px',
      minWidth: '100px',
    },
    signInButton: {
      background: '#e50914',
      color: 'white',
      border: 'none',
      padding: '6px 16px',
      borderRadius: '3px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background 0.2s ease',
      textDecoration: 'none',
      display: 'inline-block',
      lineHeight: 'normal',
      whiteSpace: 'nowrap',
      ':hover': {
        background: '#f40612',
      }
    },
  };

  // Function to handle hover effects
  const handleMouseEnter = (e) => {
    e.target.style.color = '#b3b3b3';
  };

  const handleMouseLeave = (e) => {
    e.target.style.color = 'white';
  };

  const handleSignInHover = (e, isHover) => {
    e.target.style.background = isHover ? '#f40612' : '#e50914';
  };

  return (
    <div style={styles.header}>
      <div style={styles.left}>
        <img
          style={styles.logo}
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix"
        />
        <div style={styles.nav}>
          <a 
            href="/" 
            style={styles.navLink}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >Home</a>
          <a 
            href="/" 
            style={styles.navLink}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >TV Shows</a>
          <a 
            href="/" 
            style={styles.navLink}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >Movies</a>
          <a 
            href="/" 
            style={styles.navLink}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >New & Popular</a>
          <a 
            href="/" 
            style={styles.navLink}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >My List</a>
        </div>
      </div>
      <div style={styles.right}>
        {/* Language Selector */}
        <select style={styles.languageSelector}>
          <option>English</option>
          <option>Urdu</option>
        </select>
        
        {/* Sign In Button */}
        <a 
          href="/login" 
          style={styles.signInButton}
          onMouseEnter={(e) => handleSignInHover(e, true)}
          onMouseLeave={(e) => handleSignInHover(e, false)}
        >
          Sign In
        </a>
      </div>
    </div>
  );
};

export default Header;