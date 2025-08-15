import { Backdrop, Button, Card, CardContent, Divider, Grid, Typography} from "@mui/material";
import { makeStyles } from "@mui/styles";
import React from "react";



// const useStyles = makeStyles((theme) => ({
//     backdrop: {
//         zIndex: theme?.zIndex?.drawer + 1,
//         color: "#fff",
//     },
//     root: {
//         minWidth: 300
//     },
//     icon: {
//         display: "flex",
//         justifyContent: "center"
//     },
//     textContainer: {
//         margin: theme?.spacing(2, 0)
//     },
//     divider: {
//         marginTop: '24px'
//     }
// }));

const useStyles = makeStyles((theme) => ({
    backdrop: {
        zIndex: theme?.zIndex?.drawer + 1,
        color: "#fff",
    },
    root: {
        minWidth: 300,
    },
    icon: {
        display: "flex",
        justifyContent: "center",
    },
    textContainer: {
        margin: theme?.spacing ? theme.spacing(2, 0) : "16px 0", // fallback
    },
    divider: {
        marginTop: "24px",
    },
}));


const Alert = ({ closeAlert, text, actionCompleteHandler, okButton }) => {
    const classes = useStyles();
    return (
        <Backdrop className={classes.backdrop} open={true}>
            <Card className={classes.root}>
                <CardContent>
                    <Grid container >
                        <Grid xs={12} className={classes.icon}>
                            <div style={{ width: "35px", height: "35px" }}>
                                <img
                                    src={require("../common_components/icons/warning.png")}
                                    className="logoImage"
                                    alt="nkc-logo"
                                    style={{ width: "100%", maxWidth: "100%" }}
                                />
                            </div>
                        </Grid>
                    </Grid>
                    <Grid container className={classes.textContainer}>
                        {text ? <Grid item xs={12}>
                            <Typography variant="p">{text}</Typography>
                        </Grid> :
                            <>
                                <Grid item xs={12}>
                                    <Typography variant="p">Are you sure you want to cancel all the</Typography>
                                </Grid>
                                <Grid item xs={12}>
                                    <Typography variant="p" style={{ textAlign: "center" }}>changes.</Typography>
                                </Grid>
                            </>
                        }
                    </Grid>
                    <Divider className={classes.divider} />
                    <Grid container style={{ marginTop: "8px" }}>
                        {okButton ? <Grid item xs={12} style={{ textAlign: "center" }}>
                            <Button onClick={closeAlert}>Ok</Button>
                        </Grid> :
                            <>
                                <Grid item xs={6}>
                                    <Button onClick={closeAlert}>No</Button>
                                </Grid>
                                <Divider orientation="vertical" flexItem />
                                <Grid item xs={5}>
                                    <Button color="primary" onClick={() => { closeAlert(); actionCompleteHandler && actionCompleteHandler(); }}>Yes</Button>
                                    {/* <Button color="primary" onClick = {() => {closeAlert();}}>Yes</Button> */}
                                </Grid>
                            </>
                        }
                    </Grid>
                </CardContent>
            </Card>
        </Backdrop>
    );
};

export default Alert;
