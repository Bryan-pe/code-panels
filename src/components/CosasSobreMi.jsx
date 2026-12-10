import {Box, Button, Typography, Container, Grid} from "@mui/material"
import {Link} from 'react-router-dom'

function SobreMi(){
    return(
        <Box sx={{padding:'1% 1% 0 1%'}}>
            <Container maxWidth='xl' disableGutters sx={{display:'flex', flexDirection:{xs:'column', md:'row'}, justifyContent:'space-between', padding:0}}>
                <Box sx={{justifyContent:'center', alignContent:'center', alignItems:'center', border:'solid 1px black', width:'100%', padding:'1%', marginBottom:{xs:'1%' ,md:'0'}}}>
                    <Grid container rowSpacing={1} columnSpacing={1}>
                        <Grid size={{xs:6, md:4}} sx={{border:'solid 1px black', alignItems:'center', padding:'1%', backgroundColor:'#efddf8'}}>
                            <Typography sx={{color:'#3e2e66', fontSize:'1.5rem', fontWeight:'bold', marginBottom:'10px'}}>
                                Tambien me gusta construir cosas físicas
                            </Typography>
                            <Typography sx={{color:'#3e2e66'}}>
                                En un proyecto escolar use Arduino y un modulo de reconocimiento de voz para encender LEDs. 
                                    Me gusto ver como una instruccion del codigo podia hacer que pasara algo afuera de la pantalla.
                            </Typography>
                        </Grid>

                        <Grid size={{xs:6, md:4}} sx={{border:'solid 1px black', alignItems:'center', padding:'1%', backgroundColor:'#efddf8'}}>
                            <Typography sx={{color:'#3e2e66', fontSize:'1.5rem', fontWeight:'bold', marginBottom:'10px'}}>
                                Como resuelvo problemas
                            </Typography>
                            <Typography sx={{color:'#3e2e66'}}>
                                Cuando algo falla, prefiero revisar una cosa a la vez. Por ejemplo, si una pagina no muestra datos, 
                                    compruebo que recibe javascript, que devuelve php y que esta guardando en la base de datos.
                            </Typography>
                        </Grid>

                        <Grid size={{xs:6, md:4}} sx={{border:'solid 1px black', alignItems:'center', padding:'1%', backgroundColor:'#efddf8'}}>
                            <Typography sx={{color:'#3e2e66', fontSize:'1.5rem', fontWeight:'bold', marginBottom:'10px'}}>
                                Mi lado creativo
                            </Typography>
                            <Typography sx={{color:'#3e2e66'}}>
                                Me gustan los colores pastel y los diseños tipo manga. En este portafolio quise combinar los dos para 
                                    que la pagina se sintiera mas mia.
                            </Typography>
                        </Grid>

                        <Grid size={{xs:6, md:4}} sx={{border:'solid 1px black', alignItems:'center', padding:'1%', backgroundColor:'#efddf8'}}>
                            <Typography sx={{color:'#3e2e66', fontSize:'1.5rem', fontWeight:'bold', marginBottom:'10px'}}>
                                Lo que me da curiosidad
                            </Typography>
                            <Typography sx={{color:'#3e2e66'}}>
                                Me interesa entender que pasa detras de una pagina o aplicacion. Durante mis estudios aprendi como funcionan 
                                    diferentes tipos de sistemas y el proceso que hubo detras de ellos.
                            </Typography>
                        </Grid>

                        <Grid size={{xs:6, md:4}} sx={{border:'solid 1px black', alignItems:'center', padding:'1%', backgroundColor:'#efddf8'}}>
                            <Typography sx={{color:'#3e2e66', fontSize:'1.5rem', fontWeight:'bold', marginBottom:'10px'}}>
                                Algo que quiero mejorar
                            </Typography>
                            <Typography sx={{color:'#3e2e66'}}>
                                Deberia aprender a organizar mejor mis tiempos y adoptar mejores practicas de programacion. Por ejmplo, en mis 
                                    codigos no agrego muchos comentarios y luego ya no se que hace cada parte.
                            </Typography>
                        </Grid>

                    </Grid>
                </Box>
            </Container>
        </Box>
    )
}

export default SobreMi