import {Box, Typography, Container} from "@mui/material"
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import MonitorOutlinedIcon from '@mui/icons-material/MonitorOutlined';
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined';
import DnsOutlinedIcon from '@mui/icons-material/DnsOutlined';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import {Link} from 'react-router-dom'

function Habilidades(){
    return(
        <Box sx={{padding:'1% 1% 0 1%'}}>
            <Container maxWidth='xl' disableGutters sx={{display:'flex', padding:0}}>
                <Box sx={{justifyContent:'center', alignItems:'center', border:'solid 1px black', width:'100%', padding:'1%', backgroundColor:'#f8ecfd'}}>
                    <Typography component={Link} to="/Habilidades" sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.8rem', paddingBottom:'1%', textDecoration:'none'}}>
                        <SettingsOutlinedIcon sx={{color:'#8a66b6'}}/>
                        {' '}Habilidades
                    </Typography>
                    <Box sx={{display:{xs:'block' ,md:'flex'}, gap:'1%'}}>
                        <Box sx={{border:'solid 1px black', width:'100%', height:'100%', padding:'1%', display:'flex', flexDirection:'column', backgroundColor:'#efddf8', marginBottom:{xs:'1%' ,md:'0'}}}>
                            <Box>
                                <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.4rem', paddingBottom:'1%'}}>
                                    <MonitorOutlinedIcon sx={{color:'#8a66b6'}}/>
                                    {' '}Frontend
                                </Typography>
                            </Box>
                            <Box sx={{width:'100%', height:'100%', padding:'1%', display:'flex', backgroundColor:'#efddf8', marginBottom:{xs:'1%' ,md:'0'}}}>
                                <Box sx={{display:"flex", flexDirection:'column', alignItems:'center', textAlign:'center', width:'100%', height:'100%', padding:'1%'}}>
                                    <Box component="img" src={import.meta.env.BASE_URL + 'html.png'} alt="" sx={{width:50, height:50, objectFit:'contain'}}></Box>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        HTML
                                    </Typography>
                                </Box>
                                <Box sx={{display:"flex", flexDirection:'column', alignItems:'center', textAlign:'center', width:'100%', height:'100%', padding:'1%'}}>
                                    <Box component="img" src={import.meta.env.BASE_URL + 'css.png'} alt="" sx={{width:50, height:50, objectFit:'contain'}}></Box>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        CSS
                                    </Typography>
                                </Box>
                                <Box sx={{display:"flex", flexDirection:'column', alignItems:'center', textAlign:'center', width:'100%', height:'100%', padding:'1%'}}>
                                    <Box component="img" src={import.meta.env.BASE_URL + 'javascript.png'} alt="" sx={{width:50, height:50, objectFit:'contain'}}></Box>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        JavaScript
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>

                        <Box sx={{border:'solid 1px black', width:'100%', height:'100%', padding:'1%', display:'flex', flexDirection:'column', backgroundColor:'#efddf8', marginBottom:{xs:'1%' ,md:'0'}}}>
                            <Box>
                                <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.4rem', paddingBottom:'1%'}}>
                                    <StorageOutlinedIcon sx={{color:'#8a66b6'}}/>
                                    {' '}Backend
                                </Typography>
                            </Box>
                            <Box sx={{width:'100%', height:'100%', padding:'1%', display:'flex', backgroundColor:'#efddf8', marginBottom:{xs:'1%' ,md:'0'}}}>
                                <Box sx={{display:"flex", flexDirection:'column', alignItems:'center', textAlign:'center', width:'100%', height:'100%', padding:'1%'}}>
                                    <Box component="img" src={import.meta.env.BASE_URL + 'php.png'} alt="" sx={{width:50, height:50, objectFit:'contain'}}></Box>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        PHP
                                    </Typography>
                                </Box>
                                <Box sx={{display:"flex", flexDirection:'column', alignItems:'center', textAlign:'center', width:'100%', height:'100%', padding:'1%'}}>
                                    <Box component="img" src={import.meta.env.BASE_URL + 'node_js.png'} alt="" sx={{width:50, height:50, objectFit:'contain'}}></Box>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Node.js
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>

                        <Box sx={{border:'solid 1px black', width:'100%', height:'100%', padding:'1%', display:'flex', flexDirection:'column', backgroundColor:'#efddf8', marginBottom:{xs:'1%' ,md:'0'}}}>
                            <Box>
                                <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.4rem', paddingBottom:'1%'}}>
                                    <DnsOutlinedIcon sx={{color:'#8a66b6'}}/>
                                    {' '}Bases de Datos
                                </Typography>
                            </Box>
                            <Box sx={{width:'100%', height:'100%', padding:'1%', display:'flex', backgroundColor:'#efddf8', marginBottom:{xs:'1%' ,md:'0'}}}>
                                <Box sx={{display:"flex", flexDirection:'column', alignItems:'center', textAlign:'center', width:'100%', height:'100%', padding:'1%'}}>
                                    <Box component="img" src={import.meta.env.BASE_URL + 'mysql.png'} alt="" sx={{width:50, height:50, objectFit:'contain'}}></Box>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        MySQL
                                    </Typography>
                                </Box>
                                <Box sx={{display:"flex", flexDirection:'column', alignItems:'center', textAlign:'center', width:'100%', height:'100%', padding:'1%'}}>
                                    <Box component="img" src={import.meta.env.BASE_URL + 'sqlite.png'} alt="" sx={{width:50, height:50, objectFit:'contain'}}></Box>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        SQLite
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>

                        <Box sx={{border:'solid 1px black', width:'100%', height:'100%', padding:'1%', display:'flex', flexDirection:'column', backgroundColor:'#efddf8', marginBottom:{xs:'1%' ,md:'0'}}}>
                            <Box>
                                <Typography sx={{color:'#3e2e66', fontWeight:'bold', fontSize:'1.4rem', paddingBottom:'1%'}}>
                                    <BuildOutlinedIcon sx={{color:'#8a66b6'}}/>
                                    {' '}Herramientas
                                </Typography>
                            </Box>
                            <Box sx={{width:'100%', height:'100%', padding:'1%', display:'flex', backgroundColor:'#efddf8', marginBottom:{xs:'1%' ,md:'0'}}}>
                                <Box sx={{display:"flex", flexDirection:'column', alignItems:'center', textAlign:'center', width:'100%', height:'100%', padding:'1%'}}>
                                    <Box component="img" src={import.meta.env.BASE_URL + 'git.png'} alt="" sx={{width:50, height:50, objectFit:'contain'}}></Box>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        Git
                                    </Typography>
                                </Box>
                                <Box sx={{display:"flex", flexDirection:'column', alignItems:'center', textAlign:'center', width:'100%', height:'100%', padding:'1%'}}>
                                    <Box component="img" src={import.meta.env.BASE_URL + 'github.png'} alt="" sx={{width:50, height:50, objectFit:'contain'}}></Box>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        GitHub
                                    </Typography>
                                </Box>
                                <Box sx={{display:"flex", flexDirection:'column', alignItems:'center', textAlign:'center', width:'100%', height:'100%', padding:'1%'}}>
                                    <Box component="img" src={import.meta.env.BASE_URL + 'vs_code.png'} alt="" sx={{width:50, height:50, objectFit:'contain'}}></Box>
                                    <Typography sx={{color:'#3e2e66'}}>
                                        VS
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    )
}

export default Habilidades