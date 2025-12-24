import React from 'react';
import img1 from '../imags/img1.png';
import img2 from '../imags/img2.jpg';
import img3 from '../imags/img3.jpg';

const Features = () => {
  const features = [
    {
      title: "Enjoy on your TV",
      description: "Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.",
      image: "https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/tv.png",
    },
    {
      title: "Download your shows to watch offline",
      description: "Save your favorites easily and always have something to watch.",
      image: img3
    },
    {
      title: "Watch everywhere",
      description: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
      image: img1
    },
    {
      title: "Create profiles for kids",
      description: "Send kids on adventures with their favorite characters in a space made just for them—free with your membership.",
      image: img2
    }
  ];

  const styles = {
    features: {
      borderTop: '8px solid #222',
    },
    feature: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '70px 5%',
      maxWidth: '1200px',
      margin: '0 auto',
      color: 'white',
    },
    featureReverse: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '70px 5%',
      maxWidth: '1200px',
      margin: '0 auto',
      color: 'white',
      flexDirection: 'row-reverse',
    },
    text: {
      flex: 1,
      padding: '0 3rem',
    },
    title: {
      fontSize: '3rem',
      marginBottom: '1rem',
      fontWeight: '700',
    },
    description: {
      fontSize: '1.5rem',
      fontWeight: '400',
      lineHeight: '1.4',
    },
    media: {
      flex: 1,
      position: 'relative',
    },
    mediaImg: {
      width: '100%',
      height: 'auto',
    }
  };

  return (
    <div style={styles.features}>
      {features.map((feature, index) => (
        <div key={index} style={index % 2 === 1 ? styles.featureReverse : styles.feature}>
          <div style={styles.text}>
            <h2 style={styles.title}>{feature.title}</h2>
            <p style={styles.description}>{feature.description}</p>
          </div>
          
          <div style={styles.media}>
            <img src={feature.image} alt={feature.title} style={styles.mediaImg} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Features;