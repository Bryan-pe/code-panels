/*import {Box} from "@mui/material"*/
import Navbar from "../components/Navbar"
import Hero from "../components/HeroHabilidades"
import MisHabilidades from "../components/MisHabilidades"
import Contacto from "../components/Contacto"
import Footer from "../components/Footer"

function Habilidades() {
    return (
        <>
            <Navbar />
            <Hero />
            <MisHabilidades />
            <Contacto />
            <Footer />
        </>
        /*<Box sx={{minHeight:'100vh', display:'flex', flexDirection:'column'}}>
            <Navbar />

            <Box component="main" sx={{flexGrow:1}}>
                <Hero />
                <MisHabilidades />
                <Contacto />
            </Box>

            <Footer />
        </Box>*/
    )
}
export default Habilidades