import {Box, Button, Typography, Container} from "@mui/material"
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import {Link} from "react-router-dom";

function Hero(){
    return(
        <Box sx={{padding:'1% 1% 0 1%'}}>
            <Container maxWidth='xl' sx={{backgroundImage:"url("+ import.meta.env.BASE_URL +"banner.png)", backgroundSize:'cover', backgroundPosition:'center', width:'100%', height:'auto', padding:0, border:'solid 1px black'}}>
                <Box sx={{padding: '6%', maxWidth:'50%', color:'#3e2e66'}}>
                    <Typography sx={{fontSize:'2.2rem', marginBottom:'5px', fontWeight:'bold', letterSpacing:1}}>
                        Hola, soy <Box component="span" sx={{color:'#b450d3'}}>Bryan</Box>
                    </Typography>
                    <Typography sx={{marginBottom:'10px'}}>
                        Estudiante de desarrollo de software, apasionado por la tecnologia, la creacion de aplicaciones web y el aprendizaje constante.
                    </Typography>
                    <Box sx={{display:{xs:'block' ,md:'flex'}, gap:2}}>
                        <Button component={Link} to="/Proyectos" sx={{backgroundColor:'#8a66b6', color:'white', borderRadius:4, "&:hover":{backgroundColor:'#6550a0'}, marginBottom:{xs:'10px' ,md:'0'}, marginRight:{xs:'10px' ,md:'0'}}}>Ver proyectos</Button>
                        <Button sx={{backgroundColor:'#f8ecfd', color:'black', border:'solid 1px', borderRadius:4, "&:hover":{backgroundColor:'#ebebeb'}, marginBottom:{xs:'10px' ,md:'0'}}}>
                            <MailOutlinedIcon sx={{color:'#6550a0'}}/> 
                            Contactame
                        </Button>
                    </Box>
                </Box>
            </Container>
        </Box>
    )
}

export default Hero