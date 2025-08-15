import React from 'react'
import SnackBarAlert from '../common_components/popups/SnackBarAlert'
import { Box, Button, Grid, Tooltip, Typography } from '@mui/material';
import { useLocation } from 'react-router-dom';

const ViewProduct = () => {
    const location = useLocation();
    const { product } = location.state || {};



    console.log(product, "Hello Product")
    return (
        <>
            <SnackBarAlert />
            <Grid container sx={{mt:1}}>
                <Grid item xs={6}>
                    <Box
                    // sx={{ width: 200, height: 200 }}
                    >
                        <img
                            src={product?.images[0]}
                            alt={product?.title}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                    </Box>

                </Grid>
                <Grid item xs={6} sx={{ backgroundColor: "" }}>
                    <Box sx={{ backgroundColor: "",  p: 3 }}>
                        <Typography sx={{ fontSize: "18px", fontWeight: 600, }}>{product?.title}</Typography>


                        <Typography style={{
                            // fontWeight: 'bold',
                            // color: 'rgb(13, 143, 243)',
                            // width:"200px",
                            // width: 'fit-content', 
                            // maxWidth: '100px', 
                            wordBreak: 'break-word',
                            overflowWrap: 'break-word',
                            whiteSpace: 'pre-wrap',
                            // fontSize: "16px",
                            // fontWeight: 600,
                            // color: "#444444",
                            // textAlign:"center"
                        }}>
                            {product?.description || ""}

          
                        </Typography>


                        <Typography
                            sx={{ fontSize: "18px", fontWeight: 700, mt:4,color:"#282c3f"}}
                        >
                            Price:{" "}
                            <span style={{ fontWeight: 400, color: "gray" }}>
                                {product?.price || "N/A"}
                            </span>
                        </Typography>



                    </Box>

                </Grid>
            </Grid>
        </>
    )
}

export default ViewProduct