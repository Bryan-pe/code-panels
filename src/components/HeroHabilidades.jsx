import {Box, Typography, Container} from "@mui/material"

function HeroHabilidades(){
    return(
        <Box sx={{padding:'1% 1% 0 1%'}}>
            <Container maxWidth='xl' sx={{backgroundImage:"url("+ import.meta.env.BASE_URL +"banner.png)", backgroundSize:'cover', backgroundPosition:'center', width:'100%', height:'auto', padding:0, border:'solid 1px black'}}>
                <Box sx={{padding: '6%', maxWidth:'50%', color:'#3e2e66'}}>
                    <Typography sx={{fontSize:'2.6rem', marginBottom:'5px', fontWeight:'bold', letterSpacing:1}}>
                        Habilidades
                    </Typography>
                </Box>
            </Container>
        </Box>
    )
}

export default HeroHabilidades