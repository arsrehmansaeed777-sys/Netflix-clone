import React from 'react';

const Hero = () => {
  const styles = {
    hero: {
      position: 'relative',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      color: 'white',
    },
    background: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: -1,
    },
    backgroundImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
    },
    gradient: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(0, 0, 0, 0.4)',
      backgroundImage: 'linear-gradient(to top, rgba(0, 0, 0, 0.8) 0, rgba(0, 0, 0, 0) 60%, rgba(0, 0, 0, 0.8) 100%)',
    },
    content: {
      maxWidth: '800px',
      padding: '0 20px',
      zIndex: 1,
    },
    title: {
      fontSize: '3rem',
      marginBottom: '16px',
      fontWeight: '700',
    },
    subtitle: {
      fontSize: '1.5rem',
      marginBottom: '20px',
      fontWeight: '400',
    },
    text: {
      fontSize: '1.2rem',
      marginBottom: '20px',
    },
    form: {
      display: 'flex',
      gap: '10px',
      justifyContent: 'center',
      maxWidth: '600px',
      margin: '0 auto',
    },
    input: {
      flex: 1,
      padding: '15px',
      fontSize: '16px',
      border: '1px solid #8c8c8c',
      borderRadius: '2px',
      background: 'rgba(22, 22, 22, 0.7)',
      color: 'white',
      minWidth: '400px',
    },
    button: {
      background: '#e50914',
      color: 'white',
      border: 'none',
      padding: '7px 15px',
      fontSize: '1.5rem',
      fontWeight: '500',
      borderRadius: '2px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    }
  };

  return (
    <div style={styles.hero}>
      <div style={styles.background}>
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/9d3533b2-0e2b-40b2-95e0-ecd7979cc88b/a3873901-5b7c-46eb-b9fa-12fea5197bd3/PK-en-20240311-popsignuptwoweeks-perspective_alpha_website_large.jpg"
          alt="Hero Background"
          style={styles.backgroundImg}
        />
        <div style={styles.gradient}></div>
      </div>
      
      <div style={styles.content}>
        <h1 style={styles.title}>Unlimited movies, TV shows, and more</h1>
        <h2 style={styles.subtitle}>Watch anywhere. Cancel anytime.</h2>
        <p style={styles.text}>Ready to watch? Enter your email to create or restart your membership.</p>
        
        <div style={styles.form}>
          <input type="email" placeholder="Email address" style={styles.input} />
          <button style={styles.button}>
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;