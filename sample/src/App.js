

import Navbar from './components/Navbar';
import About from './components/Aboute';
import Home from './components/home';
import Skills from './components/skills';
import Services from './components/service';
import Projects from './components/project';
import Contact from './components/contact';




import Footer from './components/footer';


function App() {
    

    return (
        
        <>
            <Home/>
            <Navbar />
            <About/>
            <Skills />
            <Services/>
            <Projects/>
            <Contact/>
            <Footer/>
        </>
    );
}

export default App;