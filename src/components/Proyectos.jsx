import {Box, Typography, Container, Grid, Chip, Stack} from "@mui/material"
import LaptopOutlinedIcon from '@mui/icons-material/LaptopOutlined';

function Proyectos(){
    return(
        <Box sx={{padding:'1% 1% 0 1%'}}>
            <Container maxWidth='xl' disableGutters sx={{display:'flex'/*, justifyContent:'space-between'*/, padding:0}}>
                <Box sx={{justifyContent:'center', alignItems:'center', border:'solid 1px black', width:'100%', padding:'1%'}}>
                    <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.8rem', paddingBottom:'1%'}}>
                        <LaptopOutlinedIcon sx={{color:'#8a66b6'}}/>
                        {' '}Proyectos
                    </Typography>
                    <Grid container rowSpacing={1} columnSpacing={1}>
                        <Grid size={6} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%'}}>
                            <Box component="img" src="/yui.jpg" alt='Yui hamburger' sx={{width:200, height:200, objectFit:'contain'}}></Box>
                            <Box sx={{display:'flex', flexDirection:'column', gap:'5px'}}>
                                <Typography>Pokedex interactiva</Typography>
                                <Typography>Aplicacion web que consulta la API de Pokemon y muestra informacion de los pokemon de forma dinamica y atractiva</Typography>
                            </Box>
                        </Grid>
                        <Grid size={6} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%'}}>
                            <Box component="img" src="/yui.jpg" alt='Yui hamburger' sx={{width:200, height:200, objectFit:'contain'}}></Box>
                            <Box sx={{display:'flex', flexDirection:'column', gap:'5px'}}>
                                <Typography>Pokedex interactiva</Typography>
                                <Typography>Aplicacion web que consulta la API de Pokemon y muestra informacion de los pokemon de forma dinamica y atractiva</Typography>
                            </Box>
                        </Grid>
                        <Grid size={6} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%'}}>
                            <Box component="img" src="/yui.jpg" alt='Yui hamburger' sx={{width:200, height:200, objectFit:'contain'}}></Box>
                            <Box sx={{display:'flex', flexDirection:'column', gap:'5px'}}>
                                <Typography>Pokedex interactiva</Typography>
                                <Typography>Aplicacion web que consulta la API de Pokemon y muestra informacion de los pokemon de forma dinamica y atractiva</Typography>
                            </Box>
                        </Grid>
                        <Grid size={6} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%'}}>
                            <Box component="img" src="/yui.jpg" alt='Yui hamburger' sx={{width:200, height:200, objectFit:'contain'}}></Box>
                            <Box sx={{display:'flex', flexDirection:'column', gap:'5px'}}>
                                <Typography>Pokedex interactiva</Typography>
                                <Typography>Aplicacion web que consulta la API de Pokemon y muestra informacion de los pokemon de forma dinamica y atractiva</Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Box>
            </Container>
        </Box>
    )
}

export default Proyectos