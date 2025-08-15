import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';
import { Box } from '@mui/material';
import { Styles } from '../../constant/GenericStyles';

export default function AccordionWrapper({name,children}) {
  return (
    <Box sx={{mb:4}}>
      <Accordion sx={{ width: "100%", marginBottom: "20px", }} >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon sx={{ fill: "#fff" }} />}
          aria-controls="panel1-content"
          id="panel1-header"
          sx={{fontWeight:'bold',backgroundColor:Styles.BackgroundColor,color:Styles.color,'&.Mui-expanded':{ height:'50px',minHeight:'50px'}}}
        >
          {name}
        </AccordionSummary>
        <AccordionDetails sx={{p:0,px:2,mt:3,mb:2}}>
     {children}
        </AccordionDetails>
      </Accordion>
  
       </Box>
  );
}