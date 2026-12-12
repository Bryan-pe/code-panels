/*import {Box} from "@mui/material"*/
import Navbar from "../components/Navbar"
import Hero from "../components/HeroSobreMi"
import Cosas from "../components/CosasSobreMi"
import Contacto from "../components/Contacto"
import Footer from "../components/Footer"

function SobreMi() {
    return (
        <>
            <Navbar />
            <Hero />
            <Cosas/>
            <Contacto />
            <Footer />
        </>
        /*<Box sx={{minHeight:'100vh', display:'flex', flexDirection:'column'}}>
            <Navbar />

            <Box component="main" sx={{flexGrow:1}}>
                <Hero />
                <Cosas/>
                <Contacto />
            </Box>

            <Footer />
        </Box>*/
    )
}
export default SobreMi