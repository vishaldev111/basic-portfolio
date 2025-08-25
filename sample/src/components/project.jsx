import { Box, Container, Grid, Card, CardContent, CardActions, Button, Typography, CardMedia } from '@mui/material';

const projects = [
    {
        title: 'HTML',
        img: 'https://cdn-icons-gif.flaticon.com/18534/18534809.gif',
        desc: 'Building responsive web pages using modern HTML5 standards. Ensures semantic structure and accessibility.'
    },
    {
        title: 'CSS',
        img: 'https://cdn-icons-gif.flaticon.com/17122/17122651.gif',
        desc: 'Creating visually appealing, responsive, and interactive web layouts using CSS3 and modern styling techniques.'
    },
    {
        title: 'BOOTSTRAP',
        img: 'https://cdn-icons-png.flaticon.com/128/5968/5968672.png',
        desc: 'Using the Bootstrap framework to create mobile-first, responsive websites quickly with pre-built components.'
    },
    {
        title: 'JAVASCRIPT',
        img: 'https://cdn-icons-gif.flaticon.com/19014/19014158.gif',
        desc: 'Adding dynamic behavior and interactivity to web pages using JavaScript. DOM manipulation and API integration.'
    },
    {
        title: 'REACT.JS',
        img: 'https://cdn-icons-gif.flaticon.com/11324/11324115.gif',
        desc: 'Building efficient and scalable single-page applications with React. Component-based architecture and state management.'
    },
    {
        title: 'SQL',
        img: 'https://cdn-icons-png.flaticon.com/128/5968/5968364.png',
        desc: 'Managing and querying relational databases using SQL. Ensures data integrity and retrieval for web applications.'
    },
];

export default function Projects() {
    return (
        <Box id="project" sx={{ py: 8, backgroundColor: '#bdc4c4ff' }}>
            <Container sx={{ mt: 3 }}>
                <Typography variant="h4" textAlign="center" gutterBottom sx={{ fontWeight: 'bolder', color: '#24496eff' }}>
                    My Projects
                    <hr />
                </Typography>
                <Grid container spacing={4} sx={{ ml: 7 ,pt:5}}>
                    {projects.map((project, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                            <Card
                                sx={{
                                    maxWidth: 320,
                                    width: '100%',
                                    height: 'auto',
                                    boxShadow: 3,

                                    transition: 'transform 0.2s ease-in-out',
                                    '&:hover': {
                                        transform: 'scale(1.01)', 
                                        boxShadow: 10,
                                    },
                                }}
                            >
                                <CardMedia
                                    component="img"
                                    height="200"
                                    image={project.img}
                                    alt={project.title}
                                    sx={{
                                        padding: '5px',
                                        marginTop: '30px',
                                        maxWidth: '100%',
                                        objectFit: 'contain',
                                    }}
                                />
                                <CardContent>
                                    <Typography variant="h6" sx={{ textAlign: 'center', fontWeight: 'bold' }}>
                                        {project.title}
                                    </Typography>
                                    <Typography sx={{ fontSize: '15px', color: 'text.secondary',fontWeight:'bold', textAlign: 'center' }}>
                                        {project.desc}
                                    </Typography>
                                </CardContent>
                                <CardActions sx={{ justifyContent: 'center' }}>
                                    <Button size="small" sx={{ backgroundColor: '#24496eff', color: 'white' }}>
                                        View
                                    </Button>
                                    <Button size="small" sx={{ backgroundColor: '#24496eff', color: 'white' }}>
                                        Code
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
}
