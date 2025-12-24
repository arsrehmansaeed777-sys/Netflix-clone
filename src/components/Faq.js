import React, { useState } from 'react';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      question: "What is Netflix?",
      answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices."
    },
    {
      question: "How much does Netflix cost?",
      answer: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from Rs 250 to Rs 1,100 a month. No extra costs, no contracts."
    },
    {
      question: "Where can I watch?",
      answer: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const styles = {
    faq: {
      background: '#000',
      color: 'white',
      padding: '70px 20px',
      borderTop: '8px solid #222',
    },
    title: {
      textAlign: 'center',
      fontSize: '3rem',
      marginBottom: '2rem',
      fontWeight: '700',
    },
    list: {
      maxWidth: '800px',
      margin: '0 auto',
    },
    item: {
      marginBottom: '10px',
    },
    question: {
      width: '100%',
      background: '#303030',
      color: 'white',
      border: 'none',
      padding: '20px',
      fontSize: '1.5rem',
      textAlign: 'left',
      cursor: 'pointer',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    answer: {
      background: '#303030',
      padding: '20px',
      borderTop: '1px solid black',
      fontSize: '1.2rem',
      lineHeight: '1.5',
    },
    signup: {
      textAlign: 'center',
      marginTop: '50px',
    },
    signupText: {
      fontSize: '1.2rem',
      marginBottom: '20px',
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
    }
  };

  return (
    <div style={styles.faq}>
      <h2 style={styles.title}>Frequently Asked Questions</h2>
      <div style={styles.list}>
        {faqData.map((item, index) => (
          <div key={index} style={styles.item}>
            <button 
              style={styles.question} 
              onClick={() => toggleFAQ(index)}
            >
              {item.question}
              <span>{activeIndex === index ? '×' : '+'}</span>
            </button>
            {activeIndex === index && (
              <div style={styles.answer}>
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      
      
    </div>
  );
};

export default FAQ;