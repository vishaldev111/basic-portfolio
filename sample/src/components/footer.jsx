import { Box, Container, Grid, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: 'gray',
        color: '#070101ff',
        py: 4,
        fontFamily: 'Roboto, sans-serif',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid
            item
            xs={12}
            sm={6}
            md={3}
            display={'flex'}
            sx={{
              ml: { xs: 0, sm: 10, md: 30 },
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' },
              textAlign: { xs: 'left', sm: 'center' },
              gap: 1,
              pl: { xs: 2, sm: 4 },
            }}
          >
            <Typography variant="body2">| 📍 Pudukkottai, TN, India |</Typography>
            <Typography variant="body2">| 📞 9500627382 |</Typography>
            <Typography variant="body2">| 📧 dkjaguar2003@gmail.com |</Typography>
          </Grid>
        </Grid>
        <Box
          textAlign="center"
          pt={4}
          fontSize="14px"
          color="black"
          sx={{ pb: 2 }}
        >
          © 2025 Vishal | All rights reserved.
        </Box>
      </Container>
    </Box>
  );
}
