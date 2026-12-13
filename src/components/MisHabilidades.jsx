import {Box, Typography, Container, Grid} from "@mui/material"
import MonitorOutlinedIcon from '@mui/icons-material/MonitorOutlined';
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined';
import DnsOutlinedIcon from '@mui/icons-material/DnsOutlined';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';

function MisHabilidades(){
    return(
        <Box sx={{padding:'1% 1% 0 1%'}}>
            <Container maxWidth='xl' disableGutters sx={{display:'flex', padding:0}}>
                <Box sx={{border:'solid 1px black', width:'100%', padding:'1%', backgroundColor:'#f8ecfd'}}>
                    <Box sx={{border:'solid 1px black', padding:'1%', marginBottom:'1%'}}>
                        <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.4rem', paddingBottom:'1%'}}>
                            <MonitorOutlinedIcon sx={{color:'#8a66b6'}}/>
                            {' '}Frontend
                        </Typography>
                        <Grid container rowSpacing={1} columnSpacing={1}>
                            <Grid size={{xs:12, md:6}} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%', padding:'1%', backgroundColor:'#efddf8'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'html.png'} alt="" sx={{width:'100%', maxWidth:'100px', height:'auto', objectFit:'contain'}}></Box>
                                <Box sx={{display:"flex", flexDirection:'column', gap:'5px'}}>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                        HTML
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Estructuro páginas, formularios y tablas
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={{xs:12, md:6}} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%', padding:'1%', backgroundColor:'#efddf8'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'css.png'} alt="" sx={{width:'100%', maxWidth:'100px', height:'auto', objectFit:'contain'}}></Box>
                                <Box sx={{display:"flex", flexDirection:'column', gap:'5px'}}>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                        CSS
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Diseño tarjetas y adapto las páginas a distintos tamaños de pantalla
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={{xs:12, md:6}} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%', padding:'1%', backgroundColor:'#efddf8'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'javascript.png'} alt="" sx={{width:'100%', maxWidth:'100px', height:'auto', objectFit:'contain'}}></Box>
                                <Box sx={{display:"flex", flexDirection:'column', gap:'5px'}}>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                        JavaScript
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Creo filtros, valido formularios y consulto APIs
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>

                    <Box sx={{border:'solid 1px black', padding:'1%', marginBottom:'1%'}}>   
                        <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.4rem', paddingBottom:'1%'}}>
                            <StorageOutlinedIcon sx={{color:'#8a66b6'}}/>
                            {' '}Backend
                        </Typography>
                        <Grid container rowSpacing={1} columnSpacing={1}>
                            <Grid size={{xs:12, md:6}} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%', padding:'1%', backgroundColor:'#efddf8'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'php.png'} alt="" sx={{width:'100%', maxWidth:'100px', height:'auto', objectFit:'contain'}}></Box>
                                <Box sx={{display:"flex", flexDirection:'column', gap:'5px'}}>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                        PHP
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Proceso formularios, manejo sesiones y conecto aplicaciones a bases de datos
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={{xs:12, md:6}} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%', padding:'1%', backgroundColor:'#efddf8'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'node_js.png'} alt="" sx={{width:'100%', maxWidth:'100px', height:'auto', objectFit:'contain'}}></Box>
                                <Box sx={{display:"flex", flexDirection:'column', gap:'5px'}}>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                        Node.js
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Ejecuto proyectos de JavaScript y gestiono dependencias con npm
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>

                    <Box sx={{border:'solid 1px black', padding:'1%', marginBottom:'1%'}}>  
                        <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.4rem', paddingBottom:'1%'}}>
                            <DnsOutlinedIcon sx={{color:'#8a66b6'}}/>
                            {' '}Bases de Datos
                        </Typography>
                        <Grid container rowSpacing={1} columnSpacing={1}>
                            <Grid size={{xs:12, md:6}} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%', padding:'1%', backgroundColor:'#efddf8'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'mysql.png'} alt="" sx={{width:'100%', maxWidth:'100px', height:'auto', objectFit:'contain'}}></Box>
                                <Box sx={{display:"flex", flexDirection:'column', gap:'5px'}}>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                        MySQL
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Diseño tablas relacionadas y escribo consultas para registrar y consultar datos
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={{xs:12, md:6}} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%', padding:'1%', backgroundColor:'#efddf8'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'sqlite.png'} alt="" sx={{width:'100%', maxWidth:'100px', height:'auto', objectFit:'contain'}}></Box>
                                <Box sx={{display:"flex", flexDirection:'column', gap:'5px'}}>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                        SQLite
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Uso una base de datos local para guardar y consultar información
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>

                    <Box sx={{border:'solid 1px black', padding:'1%', marginBottom:'1%'}}> 
                        <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.4rem', paddingBottom:'1%'}}>
                            <BuildOutlinedIcon sx={{color:'#8a66b6'}}/>
                            {' '}Herramientas
                        </Typography>
                        <Grid container rowSpacing={1} columnSpacing={1}>
                            <Grid size={{xs:12, md:6}} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%', padding:'1%', backgroundColor:'#efddf8'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'git.png'} alt="" sx={{width:'100%', maxWidth:'100px', height:'auto', objectFit:'contain'}}></Box>
                                <Box sx={{display:"flex", flexDirection:'column', gap:'5px'}}>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                        Git
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Registro los cambios de mi código con commits
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={{xs:12, md:6}} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%', padding:'1%', backgroundColor:'#efddf8'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'github.png'} alt="" sx={{width:'100%', maxWidth:'100px', height:'auto', objectFit:'contain'}}></Box>
                                <Box sx={{display:"flex", flexDirection:'column', gap:'5px'}}>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                        GitHub
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Alojo y comparto código en repositorios
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={{xs:12, md:6}} sx={{border:'solid 1px black', display:'flex', alignItems:'center', gap:'3%', padding:'1%', backgroundColor:'#efddf8'}}>
                                <Box component="img" src={import.meta.env.BASE_URL + 'vs_code.png'} alt="" sx={{width:'100%', maxWidth:'100px', height:'auto', objectFit:'contain'}}></Box>
                                <Box sx={{display:"flex", flexDirection:'column', gap:'5px'}}>
                                    <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                        VS
                                    </Typography>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Edito código y ejecuto comandos en la terminal integrada
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>
                </Box>
            </Container>
        </Box>
    )
}

export default MisHabilidades