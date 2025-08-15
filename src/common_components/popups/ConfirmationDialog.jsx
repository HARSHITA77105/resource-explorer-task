
// import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material";
// import React from "react";

// const ConfirmationDialog = ({ open, handleClose, handleConfirm, text }) => {
//     return (
//         <Dialog open={open} onClose={handleClose}>
//             <DialogTitle>Confirmation</DialogTitle>
//             <DialogContent>

//                 <Typography variant="h3" style={{ fontSize: "17px", }}>{text}</Typography>

//             </DialogContent>
//             <DialogActions>
//                 <Button onClick={handleClose} color="primary" style={{ backgroundColor: "red", color: "white", height: "30px", width: "80px" }}>
//                     No
//                 </Button>
//                 <Button onClick={handleConfirm} color="primary" autoFocus style={{ backgroundColor: "green", color: "white", height: "30px", width: "80px" }}>
//                     Yes
//                 </Button>
//             </DialogActions>
//         </Dialog>
//     );
// };
// export default ConfirmationDialog



import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { Box, Typography } from '@mui/material';
// import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material";
// import React from "react";

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

export default function AlertDialogSlide({ open, handleClose, handleConfirm, text }) {
    // const [open, setOpen] = React.useState(false);

    // const handleClickOpen = () => {
    //     setOpen(true);
    // };

    // const handleClose = () => {
    //     setOpen(false);
    // };

    return (
        <React.Fragment>
            {/* <Button variant="outlined" onClick={handleClickOpen}>
                Slide in alert dialog
            </Button> */}

            {/* <Dialog
                open={open}
                TransitionComponent={Transition}
                keepMounted
                onClose={handleClose}
                aria-describedby="alert-dialog-slide-description"
                sx={{ '& .MuiDialog-paper': { width: '25vw', maxWidth: '600px' } }} // Adjust width here

                
            >
                <DialogTitle><Typography style={{textAlign:"center",fontSize:"18px",paddingTop:5,paddingBottom:5,margin:"auto"}}>{"CONFIRMATION"}</Typography></DialogTitle>
                <DialogContent sx={{backgroundColor:""}}>
                    <DialogContentText id="alert-dialog-slide-description">
                        <Typography sx={{
                            
                            // fontSize: {lg:"19px",md:"18px",sm:"18px"},
                            fontSize:"14px",
                        
                        marginTop: "20px", textAlign: "center",color:"black" ,fontFamily:"Inter"
                        
                        }}>{text}</Typography> 
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Disagree</Button>
                    <Button onClick={handleConfirm}>Agree</Button>
                </DialogActions>
            </Dialog>
          */}


            <Dialog
                open={open}
                TransitionComponent={Transition}
                keepMounted
                onClose={handleClose}
                aria-describedby="alert-dialog-slide-description"
                sx={{
                    '& .MuiDialog-paper': {
                        width: '25vw',
                        maxWidth: '600px',
                        borderRadius: '16px',
                        // padding: '16px',
                        // backgroundColor: '#FFFFFF',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                    },
                }}
            >
                <DialogTitle sx={{ backgroundColor: "#0059B3" }}>
                    <Typography
                        sx={{
                            fontSize: '16px',
                            fontWeight: 600,
                            fontFamily: 'Inter',
                            textAlign: 'center',
                            // color: '#1A1A1A',
                            // backgroundColor:"#fff"
                        }}
                    >
                        CONFIRMATION
                    </Typography>
                </DialogTitle>

                <DialogContent>
                    <DialogContentText id="alert-dialog-slide-description" sx={{ marginTop: 3 }}>
                        <Typography
                            sx={{
                                fontSize: '15px',
                                fontFamily: 'Inter',
                                textAlign: 'center',
                                color: '#4A4A4A',
                                // padding: '10px 10px',
                            }}
                        >
                            {text}
                        </Typography>
                    </DialogContentText>
                </DialogContent>

                <DialogActions sx={{ justifyContent: 'center', gap: 2, paddingBottom: 2 }}>
                    <Button
                        onClick={handleClose}
                        sx={{
                            textTransform: 'none',
                            fontWeight: 600,
                            fontSize: '14px',
                            fontFamily: 'Inter',
                            color: '#FF4D4F',
                            border: '1px solid #FF4D4F',
                            borderRadius: '8px',
                            width: '100px',
                            // padding: '6px 20px',
                            '&:hover': {
                                backgroundColor: '#FFF1F0',
                                borderColor: '#FF4D4F',
                            },
                        }}
                    >
                        Disagree
                    </Button>
                    <Button
                        onClick={handleConfirm}
                        sx={{
                            textTransform: 'none',
                            fontWeight: 600,
                            fontSize: '14px',
                            fontFamily: 'Inter',
                            color: 'white',
                            width: '100px',

                            backgroundColor: '#1890FF',
                            borderRadius: '8px',
                            // padding: '6px 20px',
                            '&:hover': {
                                backgroundColor: '#1677D2',
                            },
                        }}
                    >
                        Agree
                    </Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}




