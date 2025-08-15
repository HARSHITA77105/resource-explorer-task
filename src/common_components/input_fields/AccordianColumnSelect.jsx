import { Box } from '@mui/system'
import React, { useEffect, useState } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import ClearIcon from '@mui/icons-material/Clear';
import { Autocomplete, Button, Checkbox, FormControlLabel, FormGroup, Grid, IconButton, Paper, TextField } from '@mui/material'
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { setAuthData } from '../../redux/AuthSlice';

const AccordianColumnSelect = ({ mainHeaderList,tableHeader,setTableHeader }) => {
  const [allAction, setAllAction] = useState(false);
  const [checkField, setCheckField] = useState({});
  const authData = useSelector((state) => state.authSlice.value);
  const location = useLocation();
  const dispatch = useDispatch();
  const [expanded, setExpanded] = React.useState(false);
  const [localHeaderList,setLocalHeaderList] = useState(authData?.[location.pathname]?.length>0 ?authData?.[location.pathname] :mainHeaderList)
  

  const handleChangeAccordian = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };



  const deactiveAndActiveAllCheckBox = (cond) => {
    let temp = [ ...localHeaderList||[] ];
    temp = temp?.map((val) => {
      return { ...val, isSelected: cond }
    })
    setLocalHeaderList(temp);
    setTableHeader(temp?.filter((val)=>val?.isSelected));
    dispatch(
        setAuthData({ ...authData,[location?.pathname]:temp })
      );

  }


  const allActionHandler = (IsAllCheck) => {
    deactiveAndActiveAllCheckBox(IsAllCheck)

    setAllAction(IsAllCheck);
  }

  const handleChange = (value, name) => {
    let temp = [ ...localHeaderList ];
    temp = temp?.map((val) => {
      if (val.key === name)
        return { ...val, isSelected: value }
      else return val;
    })
    setLocalHeaderList(temp);
    setTableHeader(temp?.filter((val)=>val?.isSelected));
    dispatch(
        setAuthData({ ...authData,[location?.pathname]:temp })
      );
  }




  useEffect(() => {

    if (mainHeaderList?.length === tableHeader?.length && !allAction) {
      setAllAction(true);
      deactiveAndActiveAllCheckBox(true)
    }

    else if(allAction && tableHeader?.length < mainHeaderList?.length) {
      setAllAction(false);
     
    }

  }, [localHeaderList])

//   useEffect(()=>{


//   },[localHeaderList])

  return (
    <Accordion expanded={expanded === 'panel1'} onChange={handleChangeAccordian('panel1')}>
    <AccordionSummary

      expandIcon={<ExpandMoreIcon  sx={{
        pointerEvents: "auto"
      }} />}
      aria-controls="panel1bh-content"
      id="panel1bh-header"
      
      sx={{ 
    pointerEvents: "none",
  margin:'1px',"&.css-o4b71y-MuiAccordionSummary-content":{margin:"1px"}}}
    >
  
      <Box style={{ display: 'flex', justifyContent: 'space-between' }}>
        <FormControlLabel  control={<Checkbox sx={{pointerEvents:"auto",}} checked={allAction} onChange={(e) => { allActionHandler(e.target.checked) }} />} label={"Select Columns"} />
        {/* <Box ><IconButton onClick={()=>deactiveAndActiveAllCheckBox(false)} ><ClearIcon/></IconButton></Box> */}
      </Box>
      </AccordionSummary>
        <AccordionDetails>
      <Paper style={{ padding: 1 }} elevation={3}>
        {/* <Box style={{ display: 'flex', justifyContent: 'space-between', padding: '5px' }}> */}
        <Grid container spacing={2} sx={{padding:'5px',overflow:'row-wrap'}}>
          {localHeaderList?.map((val) => {
            return<Grid item xs={6}> <FormControlLabel key={val?.id} control={<Checkbox checked={(val?.isSelected) ? true : false} onChange={(e) => handleChange(e.target.checked, val?.key)} />} label={val?.title.charAt(0).toUpperCase() + val?.title.substr(1).toLowerCase()} /></Grid>
          })}
         </Grid>
        {/* </Box> */}
        {/* <Button sx={{...ButtonColor,my:2}} variant='contained' style={{ float: 'right' }} onClick={() => saveEntityData(cardItem)}>Save</Button> */}
      </Paper>
      </AccordionDetails>
      </Accordion>
  )
}

export default AccordianColumnSelect