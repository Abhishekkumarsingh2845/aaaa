import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Smile, Star, Coffee, Camera, Shield } from 'lucide-react';
import './App.css';
import photo1 from './assets/photo1.jpeg?v=5';
import photo2 from './assets/photo2.jpeg?v=3';
import photo3 from './assets/photo3.jpeg?v=3';
import photo5 from './assets/photo5.jpeg?v=3';
import photo6 from './assets/photo6.jpeg?v=3';
import photo7 from './assets/photo7.jpeg?v=3';
import photo8 from './assets/photo8.jpeg?v=3';
import garimaUploaded from './assets/garima_uploaded.jpg';
import garimaDancing from './assets/garima_dancing.jpg';

// Helper component for floating hearts background
const HeartsBackground = () => {
  const [hearts, setHearts] = useState([]);
  useEffect(() => {
    const newHearts = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}vw`,
      animationDuration: `${Math.random() * 5 + 5}s`,
      animationDelay: `${Math.random() * 5}s`,
      scale: Math.random() * 0.4 + 0.3
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="hearts-container">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="heart-particle"
          style={{
            left: heart.left,
            animationDuration: heart.animationDuration,
            animationDelay: heart.animationDelay,
            transform: `scale(${heart.scale}) rotate(45deg)`
          }}
        />
      ))}
    </div>
  );
};

// Wrapper for scroll fade-in animations
const FadeInSection = ({ children, delay = 0, direction = 'up', className = '' }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const getInitialX = () => {
    if (isMobile) return 0;
    if (direction === 'left') return -50;
    if (direction === 'right') return 50;
    return 0;
  };

  const getInitialY = () => {
    if (direction === 'up') return 50;
    if (direction === 'down') return -50;
    return isMobile ? 30 : 0;
  };

  const variants = {
    hidden: { 
      opacity: 0, 
      y: getInitialY(),
      x: getInitialX()
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      x: 0,
      transition: { duration: 0.8, delay, ease: "easeOut" }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={variants}
      className={className}
      style={{ width: '100%' }}
    >
      {children}
    </motion.div>
  );
};

function App() {
  return (
    <>
      <HeartsBackground />
      <div className="app-container">

        {/* 1. Hero Section */}
        <section className="section hero-section">
          <FadeInSection delay={0.2}>
            <h1 className="hero-title serif">Every Love Story Is Beautiful... But Ours Is My Favorite.</h1>
            <p className="hero-subtitle">A journey of laughter, dreams, endless memories, and forever with Garima.</p>
          </FadeInSection>
          <FadeInSection delay={0.8}>
            <button 
              className="scroll-btn"
              onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            >
              Scroll to Begin Our Story <Heart size={18} />
            </button>
          </FadeInSection>
        </section>

        {/* 2. She Is My Home */}
        <section className="section" style={{ backgroundColor: 'var(--color-pink-soft)' }}>
          <div className="split-layout">
            <FadeInSection direction="right" className="split-column">
              <div className="split-content">
                <h2 className="section-title">She Is My Home</h2>
                <p className="section-text">
                  For the longest time, I thought home was a place—four walls, a roof, a spot on a map. 
                  But then I met you, and suddenly, home became a feeling. Home is the warmth of your embrace, 
                  the gentle sound of your laughter, and the peace I find whenever I look into your eyes.
                </p>
                <p className="section-text">
                  When you smile, the chaotic world outside fades into silence. Your presence has this magical 
                  ability to make every problem feel smaller, every burden lighter. Life simply feels complete 
                  with you, Garima. You are my safe haven, my peace, and my beautiful forever.
                </p>
              </div>
            </FadeInSection>
            <FadeInSection direction="left" delay={0.3} className="split-column">
              <div className="split-image-container">
                <img src={garimaUploaded} alt="Garima" className="split-image" />
              </div>
            </FadeInSection>
          </div>
        </section>

        {/* 3. The Girl Who Changed My Life */}
        <section className="section" style={{ backgroundColor: 'var(--color-beige)' }}>
          <div className="split-layout reverse">
            <FadeInSection direction="left" className="split-column">
              <div className="split-content">
                <h2 className="section-title">The Girl Who Changed My Life</h2>
                <p className="section-text">
                  Before you, days just passed by—ordinary, routine, and predictable. But the moment you stepped 
                  into my life, everything shifted. Suddenly, mornings became brighter, filled with the anticipation 
                  of talking to you. The mundane became magical, and life found a deeper, more beautiful meaning.
                </p>
                <p className="section-text">
                  You taught me what it means to truly care, to share a silence that isn't empty but full of love. 
                  You didn't just walk into my world; you painted it with colors I never knew existed.
                </p>
              </div>
            </FadeInSection>
            <FadeInSection direction="right" delay={0.3} className="split-column">
              <div className="photo-container">
                <img src={photo1} alt="Us" className="polaroid main-photo" />
              </div>
            </FadeInSection>
          </div>
        </section>

        {/* 4. Reasons I Love Her */}
        <section className="section" style={{ background: 'linear-gradient(to bottom, var(--color-beige), var(--color-pink-soft))' }}>
          <FadeInSection>
            <h2 className="section-title">Reasons I Love You</h2>
          </FadeInSection>
          <div className="reasons-grid">
            {[
              { icon: <Smile size={32}/>, title: "Her Smile", desc: "It’s not just a smile; it’s a sunrise that chases away every shadow. Seeing you happy is the single greatest joy of my life." },
              { icon: <Heart size={32}/>, title: "Her Caring Heart", desc: "You love with an intensity and purity that leaves me in awe. Your kindness is a rare gift that makes the world better." },
              { icon: <Sparkles size={32}/>, title: "The Way She Laughs", desc: "Your laughter is my favorite melody. It's effortless, genuine, and instantly contagious, filling my soul with absolute warmth." },
              { icon: <Shield size={32}/>, title: "How She Supports Me", desc: "You believe in me even when I doubt myself. You are my greatest anchor, holding me steady through every storm." },
              { icon: <Star size={32}/>, title: "The Peace I Feel", desc: "In your arms, the world stops spinning. There is a profound, beautiful stillness that I only ever find when I am with you." },
              { icon: <Camera size={32}/>, title: "Unforgettable Moments", desc: "With you, even a simple trip to the grocery store feels like an adventure. You turn the ordinary into extraordinary." }
            ].map((reason, idx) => (
              <FadeInSection key={idx} delay={idx * 0.1} direction="up">
                <div className="glass-card">
                  <div className="card-icon">{reason.icon}</div>
                  <h3 className="card-title serif">{reason.title}</h3>
                  <p>{reason.desc}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </section>

        {/* 5. The Day She Said "Yes" */}
        <section className="section" style={{ backgroundColor: '#1A1515', color: 'var(--color-white)' }}>
          <FadeInSection>
            <h2 className="section-title" style={{ color: 'var(--color-pink-deep)' }}>The Day You Said "Yes"</h2>
          </FadeInSection>
          <div className="split-layout">
            <FadeInSection direction="right" className="split-column">
              <div className="split-image-container">
                <img src={photo5} alt="Proposal" className="split-image" style={{ boxShadow: '0 0 40px rgba(232, 180, 184, 0.2)' }} />
              </div>
            </FadeInSection>
            <FadeInSection direction="left" delay={0.3} className="split-column">
              <div className="split-content">
                <p className="section-text" style={{ color: 'rgba(255,255,255,0.9)' }}>
                  I remember the way my heart was racing. In that one split second before I asked, time completely stopped. 
                  The entire world faded into the background, and all I could see was you.
                </p>
                <p className="section-text" style={{ color: 'rgba(255,255,255,0.9)' }}>
                  When you smiled and said "Yes," it wasn't just a word. It was the beginning of our forever. 
                  It was the moment my greatest dream became my reality. The absolute happiest moment of my life, 
                  knowing I get to hold your hand for the rest of my days.
                </p>
              </div>
            </FadeInSection>
          </div>
        </section>

        {/* 6. Our Beautiful Memories */}
        <section className="section" style={{ backgroundColor: 'var(--color-beige)' }}>
          <FadeInSection>
            <h2 className="section-title">Our Beautiful Memories</h2>
          </FadeInSection>
          <div className="gallery-grid">
            {[photo2, photo3, garimaUploaded, garimaDancing, photo7, photo8].map((photo, idx) => (
              <FadeInSection key={idx} delay={idx * 0.1} direction="up">
                <div className="gallery-item">
                  <img src={photo} alt="Memories" className="gallery-image" />
                </div>
              </FadeInSection>
            ))}
          </div>
        </section>

        {/* Our Goofy Moments */}
        <section className="section" style={{ backgroundColor: '#ffffff' }}>
          <div className="split-layout reverse">
            <FadeInSection direction="left" className="split-column">
              <div className="split-content">
                <h2 className="section-title" style={{ color: 'var(--color-pink-deep)' }}>Our Goofy Moments</h2>
                <p className="section-text">
                  For every romantic moment we share, there are ten more where we're just being completely ridiculous together. 
                  I love that I can be my weirdest, most authentic self with you. 
                </p>
                <p className="section-text">
                  Whether it's making funny faces, laughing at terrible jokes, or just acting like kids, 
                  these are the moments that make our love story truly ours. 
                </p>
              </div>
            </FadeInSection>
            <FadeInSection direction="right" delay={0.3} className="split-column">
              <div className="split-image-container">
                <img src={photo6} alt="Goofy Us" className="split-image" style={{ boxShadow: '0 0 30px rgba(0,0,0,0.1)' }} />
              </div>
            </FadeInSection>
          </div>
        </section>

        {/* A Million Lifetimes */}
        <section className="section" style={{ backgroundColor: 'var(--color-beige)' }}>
          <div className="split-layout">
            <FadeInSection direction="right" className="split-column">
              <div className="split-content">
                <h2 className="section-title">A Million Lifetimes</h2>
                <p className="section-text">
                  They say that souls recognize each other. From the moment our eyes first met, I knew you were the missing piece I had been searching for.
                  It felt less like meeting you, and more like remembering you.
                </p>
                <p className="section-text">
                  If I had a million lifetimes, I would spend every single one of them looking for you. And when I found you, 
                  I would love you just as fiercely, just as deeply as I do right now. You are my greatest adventure.
                </p>
              </div>
            </FadeInSection>
            <FadeInSection direction="left" delay={0.3} className="split-column">
              <div className="split-image-container">
                <img src={photo7} alt="Together" className="split-image" />
              </div>
            </FadeInSection>
          </div>
        </section>

        {/* My Promises to You */}
        <section className="section" style={{ background: 'linear-gradient(to bottom, var(--color-pink-soft), var(--color-beige))' }}>
          <FadeInSection>
            <h2 className="section-title">My Promises to You</h2>
            <p className="section-text" style={{ maxWidth: '900px', marginBottom: '3rem' }}>
              Love is not just a feeling; it is a choice I make every single day. And today, just like every day, I choose you. Here are my promises to you, now and forever.
            </p>
          </FadeInSection>
          <div className="reasons-grid">
            {[
              { icon: <Heart size={32}/>, title: "To Love Without Limits", desc: "I promise to love you unconditionally, on your best days and especially on your hardest days." },
              { icon: <Shield size={32}/>, title: "To Protect Your Peace", desc: "I promise to be your safe space, a place where you can always find comfort, understanding, and rest." },
              { icon: <Sparkles size={32}/>, title: "To Never Stop Trying", desc: "I promise to keep dating you, to keep surprising you, and to never let the magic of 'us' fade away." }
            ].map((promise, idx) => (
              <FadeInSection key={idx} delay={idx * 0.1} direction="up">
                <div className="glass-card">
                  <div className="card-icon" style={{ color: 'var(--color-pink-deep)' }}>{promise.icon}</div>
                  <h3 className="card-title serif">{promise.title}</h3>
                  <p>{promise.desc}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </section>

        {/* When I Look At You */}
        <section className="section" style={{ backgroundColor: '#ffffff' }}>
          <div className="split-layout">
            <FadeInSection direction="left" className="split-column">
              <div className="split-content">
                <h2 className="section-title" style={{ color: 'var(--color-pink-deep)' }}>When I Look At You</h2>
                <p className="section-text">
                  I don't just see the most beautiful girl in the world. I see my future. I see late-night conversations, 
                  Sunday morning coffees, endless laughter, and a love that only grows deeper with time. 
                </p>
                <p className="section-text">
                  Every time our eyes meet, I fall in love all over again. You are my masterpiece, my heart's greatest joy, 
                  and the best thing that has ever happened to me.
                </p>
              </div>
            </FadeInSection>
            <FadeInSection direction="right" delay={0.3} className="split-column">
              <div className="split-image-container">
                <img src={photo3} alt="Stunning Garima" className="split-image" style={{ boxShadow: '0 0 30px rgba(232, 180, 184, 0.2)' }} />
              </div>
            </FadeInSection>
          </div>
        </section>

        {/* You Are My Magic */}
        <section className="section" style={{ backgroundColor: 'var(--color-beige)' }}>
          <div className="split-layout reverse">
            <FadeInSection direction="left" className="split-column">
              <div className="split-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <Sparkles size={40} style={{ color: 'var(--color-gold)', marginBottom: '2rem' }} />
                <h2 className="section-title serif" style={{ fontSize: 'clamp(1.75rem, 4.5vw, 2.5rem)' }}>You Are My Magic</h2>
                <p className="section-text" style={{ fontStyle: 'italic', fontSize: 'clamp(1rem, 3vw, 1.2rem)', color: 'var(--text-muted)' }}>
                  "In a world where everything is constantly changing, my love for you is the one constant. 
                  You are the poetry I never knew how to write, and the song my heart has always wanted to sing."
                </p>
              </div>
            </FadeInSection>
            <FadeInSection direction="right" delay={0.3} className="split-column">
              <div className="split-image-container">
                <img src={garimaUploaded} alt="You Are My Magic" className="split-image" style={{ boxShadow: '0 0 30px rgba(0,0,0,0.15)' }} />
              </div>
            </FadeInSection>
          </div>
        </section>

        {/* 7. Every Journey Is Better With You */}
        <section className="section" style={{ backgroundColor: 'var(--color-pink-soft)' }}>
          <FadeInSection>
            <h2 className="section-title">Every Journey Is Better With You</h2>
            <p className="section-text" style={{ maxWidth: '900px' }}>
              Whether we are traveling across the world, taking a simple evening walk, sipping coffee in silence, 
              or staying up late just talking about nothing—everything is infinitely better because you are there. 
              You are my favorite travel companion and my favorite destination.
            </p>
            <div style={{ marginTop: '2rem', color: 'var(--color-gold)' }}>
              <Coffee size={48} />
            </div>
          </FadeInSection>
        </section>

        {/* 8. A Letter To Garima */}
        <section className="section letter-section">
          <FadeInSection>
            <div className="letter-paper">
              <h2 className="section-title" style={{ textAlign: 'left', color: 'var(--color-pink-deep)', fontSize: 'clamp(1.5rem, 5vw, 2rem)' }}>My Dearest Garima,</h2>
              <div className="letter-text">
                <p style={{ marginBottom: '1.5rem' }}>
                  Thank you. Thank you for choosing me, for believing in me, and for standing beside me through every high and low. 
                  You have made my life more beautiful than I ever could have imagined.
                </p>
                <p style={{ marginBottom: '1.5rem' }}>
                  You are the gentle breeze on a warm summer day, the calm after the storm, the melody I want to listen to for the rest of my life. 
                  Your love is the greatest gift I have ever received.
                </p>
                <p style={{ marginBottom: '1.5rem' }}>
                  If I had the chance to live my life all over again, I would find you sooner so I could love you longer. I would choose you in every lifetime, in every universe, every single time.
                </p>
                <p>
                  Yours completely,<br />
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontStyle: 'normal', fontWeight: '500' }}>Forever</span>
                </p>
              </div>
            </div>
          </FadeInSection>
        </section>

        {/* 9. Forever */}
        <section className="section forever-section">
          <FadeInSection>
            <div className="forever-text serif">
              <p style={{ marginBottom: '1rem' }}>No matter where life takes us...</p>
              <p style={{ marginBottom: '1rem' }}>No matter how many years pass...</p>
              <p style={{ marginBottom: '3rem' }}>No matter how old we become...</p>
              
              <p style={{ marginBottom: '1rem' }}>If I had to choose my favorite place in the world...</p>
              <p style={{ marginBottom: '3rem', fontSize: 'clamp(1.8rem, 6vw, 2.5rem)', color: 'var(--color-pink-deep)' }}>It would always be beside you.</p>
              
              <p style={{ marginBottom: '1rem' }}>Because home isn't a place anymore...</p>
              <p style={{ marginBottom: '4rem', fontSize: 'clamp(2.2rem, 8vw, 3rem)', color: 'var(--color-gold)' }}>Home is Garima.</p>
              
              <div style={{ fontSize: 'clamp(1.1rem, 3vw, 1.5rem)', opacity: 0.8 }}>
                <p>I love you.</p>
                <p>Yesterday.</p>
                <p>Today.</p>
                <p>Tomorrow.</p>
                <p style={{ color: 'var(--color-pink-deep)', marginTop: '1rem', fontSize: 'clamp(1.5rem, 5vw, 2rem)' }}>Forever.</p>
              </div>
            </div>
          </FadeInSection>
        </section>

      </div>
    </>
  );
}

export default App;
