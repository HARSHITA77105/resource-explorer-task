import { Box, Button, Typography } from "@mui/material"
import { useNavigate } from "react-router-dom"

export const ActionButtons = ({ onClickHandle, action, handleCancel }) => {
    // const navigate = useNavigate()

    return (
        // <Box sx={{ float: "right", mr: 2, mt: 1 }}>


        <Box sx={{ display: "flex", justifyContent: "space-between" }}>


            {/* <Button type="button" sx={{ fontSize: 11, textTransform: "none" }} variant="outlined" onClick={() => handleCancel()}>
                <Typography sx={{ color: "#2B5583", fontSize: "16px" }}>Cancel</Typography>
            </Button> */}

            <Button
                sx={{ 
                    
                    // mr: 2, paddingLeft: 2, ml: 1, paddingRight: 2,

                    padding:'8px 8px 8px 8px',
                    color:"#0059B3",
                    // '&:hover': {
                    //     backgroundColor: "#fff", 
                    //   },
                    
                    textTransform: "none",borderRadius:'8px',height:'42px',width:'116px' }}
                type="button"
                variant="outlined"
                onClick={() => handleCancel()}
            >

                <Typography sx={{ fontSize: "12px",fontWeight:500,
                    fontFamily:"inter", }}>Cancel</Typography>


            </Button>




            <Button
                sx={{
                    
                    // mr: 2, paddingLeft: 3, ml: 1, paddingRight: 3, 
                    padding:'8px 8px 8px 8px',ml:1,
                    backgroundColor:"#0059B3",
                    // '&:hover': {
                    //     backgroundColor: "#0059B3", // same color on hover
                    //   },
                
                    
                    
                    textTransform: "none",borderRadius:'8px',height:'42px',width:'116px' }}
                type="button"
                variant="contained"
                onClick={() => onClickHandle()}
            >

                <Typography sx={{ fontSize: "12px",fontWeight:500,
                    fontFamily:"inter", }}> {action || 'Add'}</Typography>


            </Button>

        </Box>

    )
}