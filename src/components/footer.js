import React from 'react';

const Footer = () => {
  const styles = {
    footer: {
      background: '#000',
      color: '#757575',
      padding: '70px 20px',
      borderTop: '8px solid #222',
    },
    content: {
      maxWidth: '1000px',
      margin: '0 auto',
    },
    phone: {
      marginBottom: '30px',
      fontSize: '1rem',
    },
    links: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginBottom: '30px',
    },
    column: {
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
    },
    link: {
      color: '#757575',
      textDecoration: 'none',
      fontSize: '0.9rem',
    },
    language: {
      marginBottom: '30px',
    },
    select: {
      background: '#000',
      color: '#757575',
      border: '1px solid #333',
      padding: '10px',
      fontSize: '1rem',
    },
    country: {
      fontSize: '0.9rem',
      color: '#757575',
    }
  };

  return (
    <div style={styles.footer}>
      <div style={styles.content}>
        <p style={styles.phone}>Questions? Call 000-800-040-1843</p>
        
        <div style={styles.links}>
          <div style={styles.column}>
            <a href="/" style={styles.link}>FAQ</a>
            <a href="/" style={styles.link}>Investor Relations</a>
            <a href="/" style={styles.link}>Privacy</a>
            <a href="/" style={styles.link}>Speed Test</a>
          </div>
          <div style={styles.column}>
            <a href="/" style={styles.link}>Help Centre</a>
            <a href="/" style={styles.link}>Jobs</a>
            <a href="/" style={styles.link}>Cookie Preferences</a>
            <a href="/" style={styles.link}>Legal Notices</a>
          </div>
          <div style={styles.column}>
            <a href="/" style={styles.link}>Account</a>
            <a href="/" style={styles.link}>Ways to Watch</a>
            <a href="/" style={styles.link}>Corporate Information</a>
            <a href="/" style={styles.link}>Only on Netflix</a>
          </div>
          <div style={styles.column}>
            <a href="/" style={styles.link}>Media Centre</a>
            <a href="/" style={styles.link}>Terms of Use</a>
            <a href="/" style={styles.link}>Contact Us</a>
          </div>
        </div>
        
        <div style={styles.language}>
          <select style={styles.select}>
            <option>English</option>
            <option>Urdu</option>
          </select>
        </div>
        
        <p style={styles.country}>Netflix Pakistan</p>
      </div>
    </div>
  );
};

export default Footer;