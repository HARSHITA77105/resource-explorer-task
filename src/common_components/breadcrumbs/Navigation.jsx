import { Breadcrumbs, Stack, Link, Grid, Button, Menu, MenuItem, MenuList, Paper, Popper, Divider } from "@mui/material";
import React from "react";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { useNavigate } from "react-router-dom";
import AddCircleRoundedIcon from "@mui/icons-material/AddCircleRounded";

const Navigation = ({ topviewNav, buttonName,activeLink,setActiveLink,handleAction,anchorEl,setAnchorEl ,setOpenModalForFeasibility,setOpenModalForCapture,sectionActiveLink}) => {
  const navigate = useNavigate();
  const handleClick = (event, path) => {
    event.preventDefault();
    navigate(`/bid/${sectionActiveLink}/${path}`);
    setActiveLink(path);
  };

  const open = Boolean(anchorEl);
  // console.log(open,'open')
  const id = open ? 'simple-popper' : undefined;


  // let topviewNav = [              //dummy
  //   {
  //     key: 1,
  //     route: "Dashboard",
  //     backPath: "/",
  //     color: "inherit",
  //     underline: "hover",
  //   },
  // ];

  const breadcrumbs = topviewNav.map((path) => (
    <Link
      underline={path.backPath === activeLink ? "none" : path?.underline}
      color={path.backPath === activeLink ? "primary" : "default"} // Change color if active
      fontWeight={path.backPath === activeLink ? "bold" : "normal"} // Bold font if active
      fontSize="medium"
      // underline="none"
      // href="#"
      key={path.key}
      onClick={(e) => handleClick(e, path.backPath)}
    >
      {path.route}
    </Link>
  ));
  return (
    <>
      <Grid item xs={10} lg={10}>
        <Stack spacing={2}>
          <Breadcrumbs
            maxItems={3}
            separator={<NavigateNextIcon fontSize="small" />}
            aria-label="breadcrumb"
          >
            {breadcrumbs}
          </Breadcrumbs>
        </Stack>
      </Grid>
      <Grid item xs={2} lg={2}>
       <>
       <Button variant="contained" onClick={handleAction} startIcon={<AddCircleRoundedIcon />} sx={{float:'right'}}>
          {buttonName}
        </Button>
        {activeLink ==="details" && <Popper id={id} open={open} anchorEl={anchorEl} sx={{width:'9rem'}}>
          <Paper>
          <MenuList dense>
            <MenuItem onClick={() => {if(sectionActiveLink === "feasibility"){
              setOpenModalForFeasibility({boolean:true,value:'text'})
            } else{setOpenModalForCapture({boolean:true,value:'text'})} ;setAnchorEl(null)}}>Text</MenuItem>
            <Divider/>
            <MenuItem onClick={() => {if(sectionActiveLink === "feasibility"){
              setOpenModalForFeasibility({boolean:true,value:'image'})
            } else{setOpenModalForCapture({boolean:true,value:'image'})};setAnchorEl(null)}}>Image</MenuItem>
          </MenuList>
          </Paper>
        </Popper>}
       </>
      </Grid>
    </>
  );
};

export default Navigation;
