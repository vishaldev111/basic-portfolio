import React, { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { Box, Button, IconButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import FileDownloadIcon from '@mui/icons-material/FileDownload';

import './pro.css';

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const handleDrawerToggle = () => {
        setOpen(!open);
    };
    const navButtonStyle = {
    color: '#FF8C00',
    fontFamily: 'Roboto, sans-serif',
    fontSize: '20px',
    textTransform: 'none',
    mx: 2,}

    return (
        <>
            <AppBar position="fixed" color="black" sx={{
                backgroundColor: '#00000099',
                backdropFilter: 'blur(5px)',
                color: 'orange',
                fontWeight: 'bolder',
                
                
            }}>
                <Toolbar>

                    <Typography className='portfolio-title ' variant="h4" sx={{ flexGrow: 1, fontFamily: 'Roboto', color: '#FAF0E6' }}>
                        <span style={{ fontWeight: 'bolder', fontSize: '40px', color: '#274df5ff' }}>P</span>
                        <span style={{ fontWeight: 'bolder', fontSize: '37px', color: '#276ff5ff' }}>o</span>
                        <span style={{ fontWeight: 'bolder', fontSize: '35px', color: '#2798f5ff' }}>r</span>
                        <span style={{ fontSize: '28px', color: '#1a9df5ff', fontWeight: 'bold' }}>tfolio</span>
                    </Typography>

                    <IconButton
                        className="menu-icon"
                        color="inherit"
                        onClick={handleDrawerToggle}
                        sx={{ display: 'none', }} 
                    >
                        <MenuIcon />
                    </IconButton>

                    
                    <Box className="nav-buttons">
                        <Button href="#home" sx={navButtonStyle}>Home</Button>
                        <Button href="#about" sx={navButtonStyle}>About</Button>
                        <Button href="#project" sx={navButtonStyle}>Projects</Button>
                        <Button href="#skills" sx={navButtonStyle}>Skills</Button>
                        <Button href="#service" sx={navButtonStyle}>Services</Button>
                        <Button href="#contact" sx={navButtonStyle}>Contact</Button>
                        <a href="resume.pdf" download>
                            <Button
                                endIcon={<FileDownloadIcon />}
                                sx={{
                                    color: 'orange',
                                    fontWeight: 'bolder',
                                    mx: 2,
                                    backgroundColor:'#412df3b0',
                                    '&:hover': { color: '#FF8C00' },
                                }}
                            >
                                Resume Download
                            </Button>
                        </a>
                    </Box>
                </Toolbar>
            </AppBar>

           
            <Drawer anchor="right" open={open} onClose={handleDrawerToggle}>
                <List sx={{ width: 250, bgcolor: '#000', height: '100%' }}>
                    <ListItem button component="a" href="#home" onClick={handleDrawerToggle}>
                        <ListItemText primary="Home" sx={{ color: '#FF8C00' }} />
                    </ListItem>
                    <ListItem button component="a" href="#about" onClick={handleDrawerToggle}>
                        <ListItemText primary="About" sx={{ color: '#FF8C00' }} />
                    </ListItem>
                    <ListItem button component="a" href="#project" onClick={handleDrawerToggle}>
                        <ListItemText primary="Projects" sx={{ color: '#FF8C00' }} />
                    </ListItem>
                    <ListItem button component="a" href="#skills" onClick={handleDrawerToggle}>
                        <ListItemText primary="Skills" sx={{ color: '#FF8C00' }} />
                    </ListItem>
                    <ListItem button component="a" href="#service" onClick={handleDrawerToggle}>
                        <ListItemText primary="Services" sx={{ color: '#FF8C00' }} />
                    </ListItem>
                    <ListItem button component="a" href="#contact" onClick={handleDrawerToggle}>
                        <ListItemText primary="Contact" sx={{ color: '#FF8C00' }} />
                    </ListItem>
                    <ListItem button component="a" href="resume.pdf" download onClick={handleDrawerToggle}>
                        <ListItemText primary="Resume Download" sx={{ color: 'orange', fontWeight: 'bold' }} />
                        <FileDownloadIcon sx={{ color: 'orange', ml: 1 }} />
                    </ListItem>
                </List>
            </Drawer>
        </>
    );
}




