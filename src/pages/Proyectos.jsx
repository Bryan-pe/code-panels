/*import {Box} from "@mui/material"*/
import Navbar from "../components/Navbar"
import Hero from "../components/HeroProyectos"
import MisProyectos from "../components/MisProyectos"
import Contacto from "../components/Contacto"
import Footer from "../components/Footer"

function Proyectos() {
    return (
        <>
            <Navbar />
            <Hero />
            <MisProyectos />
            <Contacto />
            <Footer />
        </>
        /*<Box sx={{minHeight:'100vh', display:'flex', flexDirection:'column'}}>
            <Navbar />

            <Box component="main" sx={{flexGrow:1}}>
                <Hero />
                <MisProyectos />
                <Contacto />
            </Box>

            <Footer />
        </Box>*/
    )
}
export default Proyectos