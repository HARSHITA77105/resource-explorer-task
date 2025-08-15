import * as React from 'react';
import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { red } from '@mui/material/colors';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import closedBookImage from '../Images/closedBookImage.png'
import { Box, Grid, TablePagination, Tooltip } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const ExpandMore = styled((props) => {
    const { expand, ...other } = props;
    return <IconButton {...other} />;
})(({ theme }) => ({
    marginLeft: 'auto',
    transition: theme.transitions.create('transform', {
        duration: theme.transitions.duration.shortest,
    }),
    variants: [
        {
            props: ({ expand }) => !expand,
            style: {
                transform: 'rotate(0deg)',
            },
        },
        {
            props: ({ expand }) => !!expand,
            style: {
                transform: 'rotate(180deg)',
            },
        },
    ],
}));

export default function CommonCard({ data, viewProduct, singleProduct, handleWishList, wishlist, page, rowsPerPage, handleChangePage, handleChangeRowsPerPage, totalRecord }) {
    console.log(wishlist, "Card Data")
    const [expanded, setExpanded] = React.useState(false);
    const navigate = useNavigate()

    const handleExpandClick = () => {
        setExpanded(!expanded);
    };

    return (
        <>
            <Grid container spacing={3}>
                {data &&
                    data.map((item, index) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                            <Card

                                // onClick={()=>viewProduct(item?.id)}




                                sx={{
                                    height: 450,
                                    maxWidth: 345, margin: "auto", boxShadow: "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px;", cursor: "pointer !important", transition: "transform 0.2s ease, box-shadow 0.5s ease",
                                    "&:hover": {
                                        transform: "translateY(-5px)",
                                        boxShadow: "0px 6px 16px rgba(0,0,0,0.2)"
                                    }
                                }}>
                                <CardMedia
                                    component="img"
                                    height="250"
                                    sx={{ margin: "auto", }}
                                    // image={closedBookImage}
                                    image={item?.images[0]}
                                    onClick={() =>
                                        navigate(`/product/${item.id}`, { state: { product: item } })
                                    }
                                />
                                <CardContent
                                    sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                                >


                                    <Typography style={{
                                        // fontWeight: 'bold',
                                        // color: 'rgb(13, 143, 243)',
                                        // width:"200px",
                                        // width: 'fit-content', 
                                        // maxWidth: '100px', 
                                        wordBreak: 'break-word',
                                        overflowWrap: 'break-word',
                                        whiteSpace: 'pre-wrap',
                                        fontSize: "16px",
                                        fontWeight: 600,
                                        // color: "#444444",
                                        textAlign: "center"
                                    }}>
                                        {/* {row?.tenderName || ""} */}
                                        <Tooltip arrow title={item?.title?.length > 20 ? `${item?.title}` : ""}>
                                            <span style={{ cursor: 'default' }}> {item?.title?.length > 25 ? item?.title?.slice(0, 20) + "...." : item?.title}</span>
                                        </Tooltip>
                                    </Typography>
                                    {/* <Typography
                                    sx={{ fontSize: "14px", fontWeight: 600, textAlign: "center" }}
                                >
                                    Author:{" "}
                                    <span style={{ fontWeight: 400, color: "gray" }}>
                                        {item?.author_name?.[0] || "Unknown"}
                                    </span>
                                </Typography> */}

                                    <Typography style={{
                                        // fontWeight: 'bold',
                                        // color: 'rgb(13, 143, 243)',
                                        // width:"200px",
                                        // width: 'fit-content', 
                                        // maxWidth: '100px', 
                                        wordBreak: 'break-word',
                                        overflowWrap: 'break-word',
                                        whiteSpace: 'pre-wrap',
                                        fontSize: "16px",
                                        fontWeight: 600,
                                        // color: "#444444",
                                        // textAlign:"center"
                                    }}>
                                        {/* {row?.tenderName || ""} */}

                                        <Tooltip arrow title={item?.description?.length > 40 ? `${item?.description}` : ""}>
                                            <span style={{ cursor: 'default', fontSize: "14px", fontWeight: 500 }}> {item?.description?.length > 40 ? item?.description?.slice(0, 40) + "...." : item?.description}</span>
                                        </Tooltip>
                                    </Typography>






                                    <Typography
                                        sx={{ fontSize: "14px", fontWeight: 600, textAlign: "center" }}
                                    >
                                        Price:{" "}
                                        <span style={{ fontWeight: 400, color: "gray" }}>
                                            {item?.price || "N/A"}
                                        </span>
                                    </Typography>


                                </CardContent>

                                <CardActions
                                    disableSpacing
                                    sx={{
                                        display: "flex",
                                        justifyContent: "center",
                                    }}
                                >
                                    <IconButton
                                        aria-label="add to favorites"
                                        onClick={() => handleWishList(item)}
                                    >
                                        <FavoriteIcon
                                            sx={{
                                                color: wishlist?.some((w) => w.id === item.id) ? "red" : "gray",
                                            }}
                                        />
                                    </IconButton>
                                </CardActions>

                            </Card>
                        </Grid>
                    ))}



            </Grid>

            <Box
                sx={{

                    backgroundColor: '',
                    // borderTop: '1px solid #e0e0e0'
                }}
            >
                <TablePagination
                    rowsPerPageOptions={[10, 15, 25]}
                    component="div"
                    count={totalRecord}
                    rowsPerPage={rowsPerPage}
                    page={page - 1}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Box>
        </>

    );
}
