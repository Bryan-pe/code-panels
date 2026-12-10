import {Box, Button, Typography, Container, Grid} from "@mui/material"
import {Link} from 'react-router-dom'

function SobreMi(){
    return(
        <Box sx={{padding:'1% 1% 0 1%'}}>
            <Container maxWidth='xl' disableGutters sx={{display:'flex', flexDirection:{xs:'column', md:'row'}, justifyContent:'space-between', padding:0}}>
                <Box sx={{justifyContent:'center', alignContent:'center', alignItems:'center', border:'solid 1px black', width:'100%', padding:'1%', marginBottom:{xs:'1%' ,md:'0'}, backgroundColor:'#efddf8'}}>
                    <Grid container rowSpacing={1} columnSpacing={1}>
                        <Grid size={{xs:6, md:4}} sx={{border:'solid 1px black', display:{xs:'block', md:'flex'}, alignItems:'center', gap:'3%', padding:'1%'}}></Grid>
                        <Grid size={{xs:6, md:4}} sx={{border:'solid 1px black', display:{xs:'block', md:'flex'}, alignItems:'center', gap:'3%', padding:'1%'}}></Grid>
                        <Grid size={{xs:6, md:4}} sx={{border:'solid 1px black', display:{xs:'block', md:'flex'}, alignItems:'center', gap:'3%', padding:'1%'}}></Grid>
                    </Grid>
                </Box>
            </Container>
        </Box>
    )
}

export default SobreMi