import { IconButton } from '@mui/material'
import React from 'react'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { Styles } from '../../constant/GenericStyles';

const MoreHorizButton = (props) => {
  return (
    <IconButton  {...props}><MoreHorizIcon sx={{backgroundColor:Styles.BackgroundColor,color:Styles?.color,borderRadius:'50%',padding:'0px! important',height:'35px',width:'35px'}}/></IconButton>
  )
}

export default MoreHorizButton