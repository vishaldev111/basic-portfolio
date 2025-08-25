import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { Container, LinearProgress } from '@mui/material';
import  './pro.css'

//    Image   //
import html from './html.jpeg';
import css from './css.jpeg';
import sql from './sql.jpeg';
import bootstrap from './bootstrap.jpeg';
import js from './java.jpeg';
import react from './react.jpeg';

//  Skill   //
const html1 = [{ name: 'HTML :', value: 95 }];
const css1 = [{ name: 'CSS :', value: 80 }];
const sql1 = [{ name: 'SQL :', value: 85 }];
const bootstrap1 = [{ name: 'BOOTSTRAP :', value: 95 }];
const js1 = [{ name: 'JAVASCRIPT : :', value: 90 }];
const rjs1 = [{ name: 'REACT-JS :', value: 88 }];


export default function Skills() {
    return (
        <Box sx={{ py: 8,backgroundColor:'#bdc4c4ff',}}id="skills">
        <Container sx={{ mt: 3 }}>
            <Typography
                variant="h4"
                sx={{
                    fontWeight: 'bolder',
                    textAlign: 'center',
                    mb: 4,
                    color: '#24496eff',
                
                
                    
                    
                }}
            >
                Skills <hr />
            </Typography>

            <Box sx={{ flexGrow: 1, ml: 8,pl:10, mt: 7 }}>
                <Grid container spacing={6} sx={{ml:-10}} >
                    {/* HTML */}
                    <Grid item xs={12} sm={6} md={4} sx={{ width: 300 }}>
                        <Card sx={{ maxWidth: 345 }}>
                            <CardMedia sx={{ height: 150 }} image={html} title="Html" />
                            <CardContent sx={{ height: 200 }}>
                                <Typography gutterBottom variant="h5" sx={{ textAlign: 'center', color: 'orange' }}>
                                    HTML
                                </Typography>
                                <Typography variant="body2">
                                    <Typography><strong>Text Performance:</strong> 9.6/10</Typography>
                                    <Typography><strong>Code Performance:</strong> 8.8/10</Typography>
                                    <Typography><strong>Attention:</strong> High</Typography>
                                    <Typography><strong>Skill Percentage:</strong> 95%</Typography>
                                    <Typography variant="h6" textAlign="center">| Over all performence |</Typography>
                                    {html1.map((skill, index) => (
                                        <Box key={index} sx={{ mb: 3 }}>
                                            <Typography>{skill.name}95%</Typography>
                                            <LinearProgress variant="determinate" value={skill.value} sx={{ height: 10, borderRadius: 5 }} />
                                        </Box>
                                    ))}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* CSS */}
                    <Grid item xs={12} sm={6} md={4} sx={{ width: 300 }}>
                        <Card sx={{ maxWidth: 345 }}>
                            <CardMedia sx={{ height: 150 }} image={css} title="CSS" />
                            <CardContent sx={{ height: 200 }}>
                                <Typography gutterBottom variant="h5" sx={{ textAlign: 'center', color: 'orange' }}>
                                    CSS
                                </Typography>
                                <Typography variant="body2">
                                    <Typography><strong>Text Performance:</strong> 9.6/10</Typography>
                                    <Typography><strong>Code Performance:</strong> 8.9/10</Typography>
                                    <Typography><strong>Attention:</strong> High</Typography>
                                    <Typography><strong>Skill Percentage:</strong> 95%</Typography>
                                    <Typography variant="h6" textAlign="center">| Over all performence |</Typography>
                                    {css1.map((skill, index) => (
                                        <Box key={index} sx={{ mb: 3 }}>
                                            <Typography>{skill.name}80%</Typography>
                                            <LinearProgress variant="determinate" value={skill.value} sx={{ height: 10, borderRadius: 5 }} />
                                        </Box>
                                    ))}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* SQL */}
                    <Grid item xs={12} sm={6} md={4} sx={{ width: 300 }}>
                        <Card sx={{ maxWidth: 345 }}>
                            <CardMedia sx={{ height: 150 }} image={sql} title="SQL" />
                            <CardContent sx={{ height: 200 }}>
                                <Typography gutterBottom variant="h5" sx={{ textAlign: 'center', color: 'orange' }}>
                                    SQL
                                </Typography>
                                <Typography variant="body2">
                                    <Typography><strong>Text Performance:</strong> 8.3/10</Typography>
                                    <Typography><strong>Code Performance:</strong> 8.9/10</Typography>
                                    <Typography><strong>Attention:</strong> High</Typography>
                                    <Typography><strong>Skill Percentage:</strong> 87%</Typography>
                                    <Typography variant="h6" textAlign="center">| Over all performence |</Typography>
                                    {sql1.map((skill, index) => (
                                        <Box key={index} sx={{ mb: 3 }}>
                                            <Typography>{skill.name}85%</Typography>
                                            <LinearProgress variant="determinate" value={skill.value} sx={{ height: 10, borderRadius: 5 }} />
                                        </Box>
                                    ))}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* BOOTSTRAP */}
                    <Grid item xs={12} sm={6} md={4} sx={{ width: 300 }}>
                        <Card sx={{ maxWidth: 345 }}>
                            <CardMedia sx={{ height: 150 }} image={bootstrap} title="Bootstrap" />
                            <CardContent sx={{ height: 200, }}>
                                <Typography gutterBottom variant="h5" sx={{ textAlign: 'center', color: 'orange' }}>
                                    BOOTSTRAP
                                </Typography>
                                <Typography variant="body2">
                                    <Typography><strong>Text Performance:</strong> 9.6/10</Typography>
                                    <Typography><strong>Code Performance:</strong> 9.6/10</Typography>
                                    <Typography><strong>Attention:</strong> High</Typography>
                                    <Typography><strong>Skill Percentage:</strong> 95%</Typography>
                                    <Typography variant="h6" textAlign="center">| Over all performence |</Typography>
                                    {bootstrap1.map((skill, index) => (
                                        <Box key={index} sx={{ mb: 3 }}>
                                            <Typography>{skill.name}95%</Typography>
                                            <LinearProgress variant="determinate" value={skill.value} sx={{ height: 10, borderRadius: 5 }} />
                                        </Box>
                                    ))}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* JAVASCRIPT */}
                    <Grid item xs={12} sm={6} md={4} sx={{ width: 300 }}>
                        <Card sx={{ maxWidth: 345 }}>
                            <CardMedia sx={{ height: 150 }} image={js} title="JavaScript" />
                            <CardContent sx={{ height: 200 }}>
                                <Typography gutterBottom variant="h5" sx={{ textAlign: 'center', color: 'orange' }}>
                                    JAVA-SCRIPT
                                </Typography>
                                <Typography variant="body2">
                                    <Typography><strong>Text Performance:</strong> 9.1/10</Typography>
                                    <Typography><strong>Code Performance:</strong> 9.0/10</Typography>
                                    <Typography><strong>Attention:</strong> High</Typography>
                                    <Typography><strong>Skill Percentage:</strong> 95%</Typography>
                                    <Typography variant="h6" textAlign="center">| Over all performence |</Typography>
                                    {js1.map((skill, index) => (
                                        <Box key={index} sx={{ mb: 3 }}>
                                            <Typography>{skill.name}90%</Typography>
                                            <LinearProgress variant="determinate" value={skill.value} sx={{ height: 10, borderRadius: 5 }} />
                                        </Box>
                                    ))}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* REACT-JS */}
                    <Grid item xs={12} sm={6} md={4} sx={{ width: 300 }}>
                        <Card sx={{ maxWidth: 345 }}>
                            <CardMedia sx={{ height: 150 }} image={react} title="React" />
                            <CardContent sx={{ height: 200 }}>
                                <Typography gutterBottom variant="h5" sx={{ textAlign: 'center', color: 'orange' }}>
                                    REACT-JS
                                </Typography>
                                <Typography variant="body2">
                                    <Typography><strong>Text Performance:</strong> 8.4/10</Typography>
                                    <Typography><strong>Code Performance:</strong> 8.1/10</Typography>
                                    <Typography><strong>Attention:</strong> High</Typography>
                                    <Typography><strong>Skill Percentage:</strong> 87%</Typography>
                                    <Typography variant="h6" textAlign="center">| Over all performence |</Typography>
                                    {rjs1.map((skill, index) => (
                                        <Box key={index} sx={{ mb: 3 }}>
                                            <Typography>{skill.name}88%</Typography>
                                            <LinearProgress variant="determinate" value={skill.value} sx={{ height: 10, borderRadius: 5 }} />

                                        </Box>
                                    ))}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Box>
        </Container>
        </Box>
    );
}