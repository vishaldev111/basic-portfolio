import { Box, Container, TextField, Button, Typography, InputAdornment } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import MessageIcon from '@mui/icons-material/Message';
import './pro.css';

export default function Contact() {
  return (
    <Box
      id="contact"
      sx={{
        py: 8,
        backgroundColor: '#bdc4c4ff',
        color: '#333',
        fontFamily: 'Roboto, sans-serif',
        letterSpacing: '1px',
        pb: 20,
        pt: 10
      }}
    >
      <Container maxWidth="sm">
        <Typography
          variant="h4"
          textAlign="center"
          gutterBottom
          sx={{
            fontWeight: 'bold',
            color: '#24496e',
            mb: 4,
            textTransform: 'uppercase',
          }}
        >
          Contact Me
          <hr />
        </Typography>

        <Box
          component="form"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          {/* Name */}
          <TextField
            fullWidth
            label="Name"
            placeholder="Enter your name"
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon />
                </InputAdornment>
              ),
            }}
          />

          {/* Email */}
          <TextField
            fullWidth
            label="Email"
            placeholder="Enter your email"
            variant="outlined"
            type="email"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon />
                </InputAdornment>
              ),
            }}
          />

          {/* Mobile No */}
          <TextField
            fullWidth
            label="Mobile No"
            placeholder="Enter your mobile number"
            variant="outlined"
            type="tel"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PhoneIcon />
                </InputAdornment>
              ),
            }}
          />

          {/* Message */}
          <TextField
            fullWidth
            label="Message"
            placeholder="Enter your message"
            multiline
            rows={4}
            variant="outlined"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start" sx={{mt:-10}}>
                  <MessageIcon />
                </InputAdornment>
              ),
            }}
          />

          {/* Submit Button */}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              backgroundColor: '#24496e',
              color: '#fff',
              fontWeight: 'bold',
              '&:hover': {
                backgroundColor: '#1b3b57',
              },
            }}
          >
            Send
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
