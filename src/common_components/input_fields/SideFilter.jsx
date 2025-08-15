import React, { useState } from 'react'
import GenericTextfield from './GenericTextfield'
import GenericAutocomplete from './GenericAutocomplete'
import { Box, Button, Divider, Drawer, Grid } from '@mui/material'
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { Styles } from '../../constant/GenericStyles';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import CloseIcon from '@mui/icons-material/Close';
import { Is_Column_Selection_Enable } from '../../constant/Configs';
import AccordianColumnSelect from './AccordianColumnSelect';




const SideFilter = ({data,setData,openFilter,setOpenFilter,notShowColumnSelection,tableHeader,setTableHeader,mainHeaderList}) => {
    
     
    const toggleDrawer = (anchor, open) => (event) => {
        if (event?.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
          return;
        }
        setOpenFilter(false)
      };
    
   
  const handleClearAll = ()=>{

    setOpenFilter(false)

  }


  return (
    <Box>
        <React.Fragment key={'right'}>
        <Drawer
          sx={{width:'300px !important'}}
          anchor={'right'}
          open={openFilter}
          onClose={toggleDrawer('right', false)}
          BackdropProps={{ invisible: false }}
        >
    <Box sx={{padding:'20px',display:'flex',flexDirection:'column',marginTop:'50px'}} >
    <Box
      sx={{ width:  240 }}
      role="presentation"
  
    >
      <Grid container style={{ marginTop: 0,display:'flex' }} xs={12}  >
        <Grid item xs={7} align="left" style={{
          fontWeight: 'bold', marginTop: 0, color: "#3674aa",
          cursor: "pointer",
          display:'flex'
          // textDecoration: "underline"
        }}>
          <span>
            <FilterAltIcon style={{ color: Styles.BackgroundColor, transform: "translate(-4px, 7px)" }} />

          </span>
          <span style={{
            backgroundColor: Styles?.BackgroundColor,
            color: "#fff",
            display:'flex',
            padding: "4px",
            fontSize:'15px',
            borderRadius: "5px",
            alignItems:'center',
            width:'145px'
            // textDecoration:'underline'
          }} onClick={(e) => { handleClearAll(); }}>
            <span  >Clear Filter</span>
            <span ><HighlightOffIcon color="primary" style={{ transform: "translate(2px, 5px)", fontSize: 17, color: '#fff' }} /></span> </span>

        </Grid>
        <Grid item xs={2}></Grid>
  
        <Grid item xs={2} align="right" style={{ marginTop: 0 }}>
       
          <CloseIcon style={{ cursor: "pointer" }} onClick={(e) => { 
       setOpenFilter(false)
            }} />
        </Grid>
      </Grid>

      <Divider sx={{mt:2}} />

    

      

    </Box>

    {data?.map((item)=>{
        return <ListSideBar filterField={item} />
    })}
    <Box sx={{display:'flex',justifyContent:'flex-end'}}><WrapperSpacing><Button variant='contained'>Submit</Button></WrapperSpacing></Box>
    </Box>
    <Box sx={{width:'260px',mx:'auto'}}>
    
   {Is_Column_Selection_Enable && !notShowColumnSelection && <AccordianColumnSelect tableHeader={tableHeader} setTableHeader={setTableHeader} mainHeaderList={mainHeaderList}/>}
    </Box>
    </Drawer>
      </React.Fragment>
    </Box>
    
  )
}

export default SideFilter


let ListSideBar = ({filterField})=>{
  if(filterField?.type==="text"){
      return <WrapperSpacing> <GenericTextfield/></WrapperSpacing>
  }
  else if(filterField?.type==="option"){
      return <WrapperSpacing> <GenericAutocomplete/></WrapperSpacing>
  }
  else if(filterField?.type==="date"){
      return <WrapperSpacing> <GenericTextfield type="date" /></WrapperSpacing>
  }
}


const WrapperSpacing = ({children})=>{
  return <Box sx={{marginY:'10px'}}>{children}</Box>
}