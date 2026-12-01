import {Box, Typography, Container, Grid, Chip, Stack} from "@mui/material"
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';

function Contacto(){
    return(
        <Box sx={{padding:'1%'}}>
            <Container maxWidth='xl' disableGutters sx={{display:'flex'/*, justifyContent:'space-between'*/, padding:0}}>
                <Box sx={{justifyContent:'center', alignItems:'center', border:'solid 1px black', maxWidth:'40%', width:'100%', padding:'1%', backgroundColor:'#f8ecfd'}}>
                    <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.8rem'}}>
                        <MailOutlinedIcon sx={{color:'#8a66b6'}}/>
                        {' '}Contacto
                    </Typography>
                    <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.8rem'}}>
                        ¡Hablemos!
                    </Typography>
                    <Typography sx={{color:'#3e2e66'}}>
                        Si tienes una idea, propuesta o simplemente quieres saludar, no dudes en escribirme.
                            ¡Me encantara colaborar y seguir aprendiendo junto a mas personas!
                    </Typography>
                    <Box sx={{border:'solid 1px black', borderRadius:5, padding:'1% 5% 1% 5%', marginBottom:'2%', display:'flex', alignItems:'center', backgroundColor:'#efddf8'}}>
                        <MailOutlinedIcon sx={{color:'#8a66b6', fontSize:'2rem'}}/>
                        <Box sx={{paddingLeft:'3%'}}>
                            <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                Correo
                            </Typography>
                            <Typography sx={{color:'#3e2e66'}}>
                                000016963@upotosina.edu.mx
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{border:'solid 1px black', borderRadius:5, padding:'1% 5% 1% 5%', display:'flex', alignItems:'center', backgroundColor:'#efddf8'}}>
                        <GitHubIcon sx={{color:'#8a66b6', fontSize:'2rem'}}/>
                        <Box sx={{paddingLeft:'3%'}}>
                            <Typography sx={{color:'#3e2e66', fontWeight:'bold'}}>
                                GitHub
                            </Typography>
                            <Typography sx={{color:'#3e2e66'}}>
                                https://github.com/Bryan-pe
                            </Typography>
                        </Box>
                    </Box>
                </Box>
                <Box sx={{display:"flex", justifyContent:'center', alignItems:'center', border:'solid 1px black', borderLeft:'none', maxWidth:'59%', width:'100%', padding:'1%', backgroundColor:'#f8ecfd', gap:'1%'}}>
                    
                </Box>
            </Container>
        </Box>
    )
}

export default Contacto