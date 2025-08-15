import { Typography } from '@mui/material'
import React from 'react'
import { Styles } from '../../constant/GenericStyles'

const TitleHeading = ({title}) => {
  return (
    <Typography  sx={{ color: Styles.HeadingColor, fontWeight: 600, fontSize:'22px',fontFamily:"Inter" }}>{title}</Typography>
  )
}

export default TitleHeading