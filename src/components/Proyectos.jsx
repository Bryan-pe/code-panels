import {Box, Typography, Container, Grid, Chip, Stack} from "@mui/material"
import LaptopOutlinedIcon from '@mui/icons-material/LaptopOutlined';
import {Link} from 'react-router-dom'
import {useState} from "react";

function Proyectos(){
    const [categoria, setCategoria] = useState("Todo");
    const categorias = ['Todo','HTML','CSS','JavaScript','PHP','MySQL','React','MUI','Linux','Ubuntu','VM'];
    
    return(
        <Box sx={{padding:'1% 1% 0 1%'}}>
            <Container maxWidth='xl' disableGutters sx={{display:'flex', padding:0}}>
                <Box sx={{justifyContent:'center', alignItems:'center', border:'solid 1px black', width:'100%', padding:'1%', backgroundColor:'#f8ecfd'}}>
                    <Box sx={{display:'flex' ,justifyContent:'space-between', alignItems:'center', paddingBottom:'1%'}}>
                        <Typography component={Link} to="/Proyectos" sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.8rem', minWidth:'170px', textDecoration:'none'}}>
                            <LaptopOutlinedIcon sx={{color:'#8a66b6'}}/>
                            {' '}Proyectos
                        </Typography>
                        <Stack direction="row" spacing={1} useFlexGap sx={{flexWrap:'wrap'}}>
                            {categorias.map((cat) => (
                                <Chip key={cat} label={cat} onClick={() => setCategoria(cat)} sx={{backgroundColor: categoria === cat ? '#8a66b6' : '#d7aff4', color: categoria === cat ? 'white' : '#3e2e66', fontWeight:'bold'}} />
                            ))}
                        </Stack>
                    </Box>
                    <Grid container rowSpacing={1} columnSpacing={1}>
                        {['Todo','HTML','CSS','JavaScript'].includes(categoria) && (
                            <Grid size={6} sx={{border:'solid 1px black', display:{xs:'block', md:'flex'}, alignItems:'center', gap:'3%', padding:'1%'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'poke.png'} alt='Yui hamburger' sx={{width:'100%', maxWidth:{xs:'300px', md:'200px'}, height:'auto', objectFit:'cover', borderRadius:'10px'}}></Box>
                                <Box sx={{display:'flex', flexDirection:'column', gap:'5px'}}>
                                    <Stack direction="row" spacing={1} useFlexGap sx={{flexWrap:'wrap'}}>
                                        <Chip label='Web' sx={{backgroundColor:'#8a66b6', color:'white', fontWeight:'bold'}} />
                                        <Chip label='Escolar' sx={{backgroundColor:'#ffb3d6', color:'#3e2e66', fontWeight:'bold'}} />
                                    </Stack>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.8rem'}}>
                                        Pokedex interactiva
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Aplicacion web que consulta la API de Pokemon y muestra informacion de los pokemon de forma dinamica y atractiva
                                    </Typography>
                                    <Stack direction="row" spacing={1} useFlexGap sx={{flexWrap:'wrap'}}>
                                        <Chip label='HTML' sx={{backgroundColor:'#d7aff4', color:'#3e2e66', fontWeight:'bold'}} />
                                        <Chip label='CSS' sx={{backgroundColor:'#d7aff4', color:'#3e2e66', fontWeight:'bold'}} />
                                        <Chip label='JavaScript' sx={{backgroundColor:'#d7aff4', color:'#3e2e66', fontWeight:'bold'}} />
                                    </Stack>
                                </Box>
                            </Grid>
                        )}

                        {['Todo','HTML','CSS','PHP','MySQL'].includes(categoria) && (
                            <Grid size={6} sx={{border:'solid 1px black', display:{xs:'block', md:'flex'}, alignItems:'center', gap:'3%', padding:'1%'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'car.png'} alt='Yui hamburger' sx={{width:'100%', maxWidth:{xs:'300px', md:'200px'}, height:'auto', objectFit:'cover', borderRadius:'10px'}}></Box>
                                <Box sx={{display:'flex', flexDirection:'column', gap:'5px'}}>
                                    <Stack direction="row" spacing={1} useFlexGap sx={{flexWrap:'wrap'}}>
                                        <Chip label='Web' sx={{backgroundColor:'#8a66b6', color:'white', fontWeight:'bold'}} />
                                        <Chip label='Bases de datos' sx={{backgroundColor:'#8a66b6', color:'white', fontWeight:'bold'}} />
                                        <Chip label='Escolar' sx={{backgroundColor:'#ffb3d6', color:'#3e2e66', fontWeight:'bold'}} />
                                    </Stack>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.8rem'}}>
                                        Registro de vehiculos
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Sistema web para registrar, consultar y gestionar la informacion de vehiculos, con operaciones basicas en base de datos
                                    </Typography>
                                    <Stack direction="row" spacing={1} useFlexGap sx={{flexWrap:'wrap'}}>
                                        <Chip label='PHP' sx={{backgroundColor:'#d7aff4', color:'#3e2e66', fontWeight:'bold'}} />
                                        <Chip label='MySQL' sx={{backgroundColor:'#d7aff4', color:'#3e2e66', fontWeight:'bold'}} />
                                        <Chip label='HTML' sx={{backgroundColor:'#d7aff4', color:'#3e2e66', fontWeight:'bold'}} />
                                        <Chip label='CSS' sx={{backgroundColor:'#d7aff4', color:'#3e2e66', fontWeight:'bold'}} />
                                    </Stack>
                                </Box>
                            </Grid>
                        )}

                        {['Todo','React','MUI','JavaScript'].includes(categoria) && (
                            <Grid size={6} sx={{border:'solid 1px black', display:{xs:'block', md:'flex'}, alignItems:'center', gap:'3%', padding:'1%'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'porta.png'} alt='Yui hamburger' sx={{width:'100%', maxWidth:{xs:'300px', md:'200px'}, height:'auto', objectFit:'cover', borderRadius:'10px'}}></Box>
                                <Box sx={{display:'flex', flexDirection:'column', gap:'5px'}}>
                                    <Stack direction="row" spacing={1} useFlexGap sx={{flexWrap:'wrap'}}>
                                        <Chip label='Web' sx={{backgroundColor:'#8a66b6', color:'white', fontWeight:'bold'}} />
                                        <Chip label='Escolar' sx={{backgroundColor:'#ffb3d6', color:'#3e2e66', fontWeight:'bold'}} />
                                    </Stack>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.8rem'}}>
                                        Portafolio personal
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Sitio web donde presento mis proyectos, habilidades y forma de contactarme, con un diseño simple y agradable
                                    </Typography>
                                    <Stack direction="row" spacing={1} useFlexGap sx={{flexWrap:'wrap'}}>
                                        <Chip label='React' sx={{backgroundColor:'#d7aff4', color:'#3e2e66', fontWeight:'bold'}} />
                                        <Chip label='MUI' sx={{backgroundColor:'#d7aff4', color:'#3e2e66', fontWeight:'bold'}} />
                                        <Chip label='JavaScript' sx={{backgroundColor:'#d7aff4', color:'#3e2e66', fontWeight:'bold'}} />
                                    </Stack>
                                </Box>
                            </Grid>
                        )}

                        {['Todo','Linux','Ubuntu','VM'].includes(categoria) && (
                            <Grid size={6} sx={{border:'solid 1px black', display:{xs:'block', md:'flex'}, alignItems:'center', gap:'3%', padding:'1%'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'server.png'} alt='Yui hamburger' sx={{width:'100%', maxWidth:{xs:'300px', md:'200px'}, height:'auto', objectFit:'cover', borderRadius:'10px'}}></Box>
                                <Box sx={{display:'flex', flexDirection:'column', gap:'5px'}}>
                                    <Stack direction="row" spacing={1} useFlexGap sx={{flexWrap:'wrap'}}>
                                        <Chip label='Servidor' sx={{backgroundColor:'#8a66b6', color:'white', fontWeight:'bold'}} />
                                        <Chip label='Escolar' sx={{backgroundColor:'#ffb3d6', color:'#3e2e66', fontWeight:'bold'}} />
                                    </Stack>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.8rem'}}>
                                        Servidor Ubuntu
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Configuracion basica de un servidor en Ubuntu para practicas de administracion de sistemas y servidores
                                    </Typography>
                                    <Stack direction="row" spacing={1} useFlexGap sx={{flexWrap:'wrap'}}>
                                        <Chip label='Linux' sx={{backgroundColor:'#d7aff4', color:'#3e2e66', fontWeight:'bold'}} />
                                        <Chip label='Ubuntu' sx={{backgroundColor:'#d7aff4', color:'#3e2e66', fontWeight:'bold'}} />
                                        <Chip label='VM' sx={{backgroundColor:'#d7aff4', color:'#3e2e66', fontWeight:'bold'}} />
                                    </Stack>
                                </Box>
                            </Grid>
                        )}
                    </Grid>
                </Box>
            </Container>
        </Box>
    )
}

export default Proyectos