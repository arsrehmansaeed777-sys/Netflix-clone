import React from 'react';

const Reasonup = () => {
  const reasons = [
    {
      icon: "🎬",
      title: "Unlimited Entertainment",
      description: "Access thousands of movies, TV shows, and Netflix originals."
    },
    {
      icon: "📱",
      title: "Watch Anywhere",
      description: "Stream on your phone, tablet, laptop, and TV."
    },
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Family Friendly",
      description: "Create profiles for kids with parental controls."
    },
    {
      icon: "💾",
      title: "Download & Go",
      description: "Download shows to watch offline anywhere."
    },
    {
      icon: "🚫",
      title: "No Ads, Ever",
      description: "Enjoy all your favorite content without interruptions."
    },
    {
      icon: "💰",
      title: "Great Value",
      description: "One simple subscription for the whole family."
    }
  ];

  const styles = {
    reasons: {
      background: '#000',
      color: 'white',
      padding: '70px 20px',
      borderTop: '8px solid #222',
    },
    header: {
      textAlign: 'center',
      marginBottom: '60px',
    },
    headerTitle: {
      fontSize: '3rem',
      marginBottom: '1rem',
      fontWeight: '700',
    },
    headerText: {
      fontSize: '1.5rem',
      color: '#999',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '30px',
      maxWidth: '1200px',
      margin: '0 auto 60px',
    },
    card: {
      background: 'rgba(45, 45, 45, 0.6)',
      padding: '40px 30px',
      borderRadius: '10px',
      textAlign: 'center',
      transition: 'transform 0.3s ease, background 0.3s ease',
      border: '1px solid #333',
    },
    icon: {
      fontSize: '3rem',
      marginBottom: '20px',
      display: 'block',
    },
    cardTitle: {
      fontSize: '1.5rem',
      marginBottom: '15px',
      fontWeight: '600',
      color: '#e50914',
    },
    cardDescription: {
      fontSize: '1.1rem',
      lineHeight: '1.5',
      color: '#ccc',
    },
    cta: {
      textAlign: 'center',
      maxWidth: '800px',
      margin: '0 auto',
      padding: '40px 20px',
      background: 'rgba(45, 45, 45, 0.6)',
      borderRadius: '10px',
      border: '1px solid #333',
    },
    ctaTitle: {
      fontSize: '1.5rem',
      marginBottom: '20px',
      fontWeight: '400',
    },
    form: {
      display: 'flex',
      gap: '10px',
      justifyContent: 'center',
      maxWidth: '500px',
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
      minWidth: '300px',
    },
    button: {
      background: '#e50914',
      color: 'white',
      border: 'none',
      padding: '15px 30px',
      fontSize: '1.3rem',
      fontWeight: '500',
      borderRadius: '2px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      whiteSpace: 'nowrap',
    }
  };

  return (
    <div style={styles.reasons}>
      <div style={styles.header}>
        <h2 style={styles.headerTitle}>Why Choose Netflix?</h2>
        <p style={styles.headerText}>Join millions of satisfied members worldwide</p>
      </div>
      
      <div style={styles.grid}>
        {reasons.map((reason, index) => (
          <div key={index} style={styles.card}>
            <div style={styles.icon}>{reason.icon}</div>
            <h3 style={styles.cardTitle}>{reason.title}</h3>
            <p style={styles.cardDescription}>{reason.description}</p>
          </div>
        ))}
      </div>

      
    </div>
  );
};

export default Reasonup;