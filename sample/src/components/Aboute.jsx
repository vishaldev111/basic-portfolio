
import { Box, Container, Grid, Typography } from '@mui/material';
import './pro.css';
import im from './im.jpeg';

function About() {
  return (
    
      <Box
        sx={{
          p: { xs: 2, sm: 4 ,mt: 4,py:8},
          margin: 'auto',
        }}

        id="about"
      >
        <Container sx={{ mt: 5 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 'bolder',
            textAlign: 'center',
            mb: 4,
            color: '#24496eff',
          }}
        >
          About Me
          <hr />
        </Typography>

        <Grid
          container
          spacing={{ xs: 4, sm: 6, md: 8 }} 
          alignItems="center"
          justifyContent="center"
        >
          <Grid item xs={12} md={5} sx={{ textAlign: 'center' }}>
            <img
              className="img"
              src={im}
              alt="S. Vishal"
              style={{
                width: '600px',

                maxWidth: '320px',
                height: '350px',
                borderRadius: '15px',
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: '14px', sm: '16px', md: '17px' },
                color: '#333',

                lineHeight: 2,
                px: { xs: 1, sm: 3 },
                textAlign: { xs: 'center', md: 'left' },
              }}
            >
              <strong>Name:</strong> S. Vishal<br />
              <strong>Age:</strong> 21 (years)<br />
              <strong>DOB:</strong> 25/04/2003<br />
              <strong>Role:</strong> Full Stack Developer<br />
              <strong>Experience:</strong> Fresher<br />
              <strong>Skills:</strong> HTML, CSS, JavaScript, React JS<br />
              <strong>Education:</strong> B.Sc. in Computer Science<br />
              <strong>Languages:</strong> English, Tamil<br />
              <strong>Location:</strong> Pudukkottai, Tamil Nadu, India<br />
              <strong>Address:</strong> 58/5B, KVS Street, Alangudi, Pudukkottai<br />
              <strong>Mobile:</strong> 9500627382<br />
              <strong>Email:</strong> dkjaguar2003@gmail.com<br />
            </Typography>
          </Grid>
        </Grid>
        </Container>
      </Box>
   
  );
}

export default About;
