import {Box, Button, Typography, Container} from "@mui/material"
import {Link} from 'react-router-dom'

function HeroSobreMi(){
    return(
        <Box sx={{padding:'1% 1% 0 1%'}}>
            <Container maxWidth='xl' disableGutters sx={{display:'flex', flexDirection:{xs:'column', md:'row'}, justifyContent:'space-between', padding:0}}>
                <Box sx={{justifyContent:'center', alignContent:'center', alignItems:'center', border:'solid 1px black', maxWidth:{xs:'100%' ,md:'54%'}, width:'100%', padding:'1%', paddingLeft:'3%', marginBottom:{xs:'1%' ,md:'0'}, backgroundColor:'#efddf8'}}>
                    <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'3rem'}}>
                        Sobre mí
                    </Typography>
                    <Typography sx={{color:'#3e2e66', fontSize:'2.2rem', marginBottom:'5px', fontWeight:'bold', letterSpacing:1}}>
                        Hola, soy <Box component="span" sx={{color:'#b450d3'}}>Bryan</Box>
                    </Typography>
                    <Typography sx={{color:'#3e2e66', marginBottom:'10px'}}>
                        Estudio desarrollo de software y aplicaciones. Me gusta hacer paginas faciles de usar, darles un estilo propio, cuidar como se ve una pagina y entender como funciona por dentro.
                    </Typography>
                    <Button component={Link} to="/Proyectos" sx={{backgroundColor:'#8a66b6', color:'white', borderRadius:4, "&:hover":{backgroundColor:'#6550a0'}, marginBottom:{xs:'10px' ,md:'0'}, marginRight:{xs:'10px' ,md:'0'}}}>Ver mis proyectos</Button>
                </Box>
                <Box sx={{border:'solid 1px black', maxWidth:{xs:'100%' ,md:'45%'}, width:'100%', backgroundColor:'#8a66b6'}}>
                    <Box component="img" src={import.meta.env.BASE_URL + 'desk.jpeg'} sx={{width:'100%', height:'100%', padding:0}}></Box>
                </Box>
            </Container>
        </Box>
    )
}

export default HeroSobreMi