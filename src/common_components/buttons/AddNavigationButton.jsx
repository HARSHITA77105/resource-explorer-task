import { Button } from '@mui/material'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Styles } from '../../constant/GenericStyles';

const AddNavigationButton = ({buttonText,redirectUrl}) => {
    const navigate = useNavigate();
  return (
    <Button variant='contained' 
    // sx={{float:'right',my:2,}} 
    onClick={()=>navigate(redirectUrl)}>{buttonText||"+ Add"}</Button>
  )
}

export default AddNavigationButton;