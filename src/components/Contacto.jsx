import {Box, Typography, Container, Stack, TextField, Button} from "@mui/material"
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import {Link} from 'react-router-dom'

function Contacto(){
    return(
        <Box sx={{padding:'1%'}}>
            <Container maxWidth='xl' disableGutters sx={{display:'flex'/*, justifyContent:'space-between'*/, padding:0}}>
                <Box id="Contacto" sx={{justifyContent:'center', alignItems:'center', border:'solid 1px black', maxWidth:'40%', width:'100%', padding:'1%', backgroundColor:'#f8ecfd'}}>
                    <Typography component={Link} to="/Contacto" sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.8rem', textDecoration:'none'}}>
                        <MailOutlinedIcon sx={{color:'#8a66b6'}}/>
                        {' '}Contacto
                    </Typography>
                    <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.8rem'}}>
                        ¡Hablemos!
                    </Typography>
                    <Typography sx={{color:'#3e2e66', paddingBottom:'1%'}}>
                        Si tienes una idea, propuesta o simplemente quieres saludar, no dudes en escribirme.
                            ¡Me encantara colaborar y seguir aprendiendo junto a mas personas!
                    </Typography>
                    <Box sx={{border:'solid 1px black', borderRadius:5, padding:'1% 5% 1% 5%', marginBottom:'2%', display:'flex', alignItems:'center', backgroundColor:'#efddf8'}}>
                        <MailOutlinedIcon sx={{color:'#8a66b6', fontSize:'2rem'}}/>
                        <Box sx={{paddingLeft:'3%'}}>
                            <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                Correo
                            </Typography>
                            <Typography sx={{color:'#3e2e66', fontSize:{xs:'0.5rem', sm:'11px', md:'1rem'}}}>
                                000016963@upotosina.edu.mx
                            </Typography>
                        </Box>
                    </Box>
                    <Box component="a" href="https://github.com/Bryan-pe" sx={{border:'solid 1px black', borderRadius:5, padding:'1% 5% 1% 5%', display:'flex', alignItems:'center', backgroundColor:'#efddf8', textDecoration:'none'}}>
                        <GitHubIcon sx={{color:'#8a66b6', fontSize:'2rem'}}/>
                        <Box sx={{paddingLeft:'3%'}}>
                            <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                GitHub
                            </Typography>
                            <Typography sx={{color:'#3e2e66', fontSize:{xs:'0.5rem', sm:'11px', md:'1rem'}}}>
                                https://github.com/Bryan-pe
                            </Typography>
                        </Box>
                    </Box>
                </Box>
                <Box sx={{display:"flex", justifyContent:'center', alignItems:'center', border:'solid 1px black', borderLeft:'none', maxWidth:'59%', width:'100%', padding:'1%', backgroundColor:'#f8ecfd', gap:'1%'}}>
                    <Stack spacing={2} sx={{width:'100%'}}>
                        <Stack direction={{xs:'column', sm:'row'}} spacing={2}>
                            <TextField label="Nombre" name="nombre" fullWidth required></TextField>
                            <TextField label="Correo" name="correo" fullWidth required></TextField>
                        </Stack>
                        <TextField label="Mensaje" name="mensaje" fullWidth required></TextField>
                        <Button sx={{backgroundColor:'#8a66b6', color:'white', borderRadius:4, "&:hover":{backgroundColor:'#6550a0'}, marginBottom:{xs:'10px' ,md:'0'}, marginRight:{xs:'10px' ,md:'0'}}}>
                            <SendOutlinedIcon /> 
                            Enviar mensaje
                        </Button>
                    </Stack>
                </Box>
            </Container>
        </Box>
    )
}

export default Contacto