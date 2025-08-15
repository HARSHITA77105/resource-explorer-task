import { Box } from '@mui/system'
import React, { useEffect, useState } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import ClearIcon from '@mui/icons-material/Clear';
import { Autocomplete, Button, Checkbox, FormControlLabel, FormGroup, Grid, IconButton, Paper, TextField } from '@mui/material'
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const PermissionCard = ({ cardItem, setListData, moduleIndex, saveEntityData }) => {
  const [allAction, setAllAction] = useState(false);
  const [checkField, setCheckField] = useState({});
  const [expanded, setExpanded] = React.useState(false);

  const handleChangeAccordian = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };



  const deactiveAndActiveAllCheckBox = (cond) => {
    let temp = { ...cardItem };
    temp["operations"] = temp?.operations.map((val) => {
      return { ...val, permissionMode: cond }
    })
    setListData((prev) => {
      return prev?.map((val, index) => {
        if (val?.name === cardItem?.name) {
          return temp;
        }
        else return val;
      })
    })

  }


  const allActionHandler = (IsAllCheck) => {
    deactiveAndActiveAllCheckBox(IsAllCheck)

    setAllAction(IsAllCheck);
  }

  const handleChange = (value, name) => {
    let temp = { ...cardItem };
    temp["operations"] = temp.operations.map((val) => {
      if (val.name === name)
        return { ...val, permissionMode: value }
      else return val;
    })
    setListData((prev) => {
      return prev?.map((val) => {
        if (val?.name === cardItem?.name) {
          return temp;
        }
        else return val;
      })
    })
  }

  useEffect(() => {
    // debugger;
    let checkAllEntity = cardItem?.operations?.filter((val) => !val?.permissionMode);
    if (checkAllEntity.length > 0) {
      setAllAction(false);
    }
    else {
      setAllAction(true);
      // deactiveAndActiveAllCheckBox(true)
    }

  }, [cardItem])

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
        <FormControlLabel control={<Checkbox sx={{pointerEvents:"auto"}} checked={allAction} onChange={(e) => { allActionHandler(e.target.checked) }} />} label={cardItem?.name} />
        {/* <Box ><IconButton onClick={()=>deactiveAndActiveAllCheckBox(false)} ><ClearIcon/></IconButton></Box> */}
      </Box>
      </AccordionSummary>
        <AccordionDetails>
      <Paper style={{ padding: 1 }} elevation={3}>
        {/* <Box style={{ display: 'flex', justifyContent: 'space-between', padding: '5px' }}> */}
        <Grid container spacing={2} sx={{padding:'5px'}}>
          {cardItem?.operations?.map((val) => {
            return<Grid item xs={2}> <FormControlLabel key={val?.id} control={<Checkbox checked={(val?.permissionMode) ? true : false} onChange={(e) => handleChange(e.target.checked, val?.name)} />} label={val?.name.charAt(0).toUpperCase() + val?.name.substr(1).toLowerCase()} /></Grid>
          })}
         </Grid>
        {/* </Box> */}
        <Button sx={{my:2}} variant='contained' style={{ float: 'right' }} onClick={() => saveEntityData(cardItem)}>Save</Button>
      </Paper>
      </AccordionDetails>
      </Accordion>
  )
}

export default PermissionCard