import { Box, Chip, Grid, Paper, Typography } from '@mui/material'
import React from 'react'

const SimpleCard = ({list,handleClick,handleDelete,id})=>{
    return  <Chip sx={{px:1,py:2.5,  "& .MuiChip-deleteIcon": {
      fill: "white",
    }}}
    label= {`${list?.name}(RST448),Dept- ${list?.dept}`}
    onClick={handleClick}
    onDelete={()=>handleDelete(id)}
  />
    
  }

export default SimpleCard