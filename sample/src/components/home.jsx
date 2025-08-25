import React, { useState, useEffect } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import img from './bg.jfif';
import './pro.css';

function Home() {
  const [showName, setShowName] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowName((prev) => !prev);
    }, 3000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      id="home"
      sx={{
        height: '100vh',
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${img})`,
        backgroundSize: 'cover',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        px: 2,
        textAlign: 'center',
        color: 'white',
      }}
    >
      <div className="text-slider">
        {showName ? (
          <Typography variant="h2" className="slide-text">
          <span className='vishal-name'> HI,</span> I'm <span className="vishal-name">Vishal</span>
          </Typography>
        ) : (
          <Typography variant="h2" className="slide-text1">
            I'm a <span className="highlight-role">Full Stack Developer</span>
          </Typography>
        )}
      </div>
    </Box>
  );
}

export default Home;