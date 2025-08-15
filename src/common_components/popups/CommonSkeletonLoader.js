// components/CommonSkeleton.jsx
import React from 'react';
import { Skeleton, Box, Typography } from '@mui/material';

const CommonSkeleton = ({
  count = 3,
  height = 40,
  width = '100%',
  variant = 'rounded',
  spacing = 1,
  columnCount="",
    cellWidths = [1,2,3,4],
}) => {
  return (
    <Box sx={{height:'60px',display:'flex', gap:1,paddingX:1}}>
      {/* <Typography sx={{textAlign:'center'}}>Loading</Typography> */}
      {Array.from({ length: columnCount }).map((_, idx) => (
        // <Box sx={{display:'flex', gap:1}}>

        <Skeleton
          key={idx}
          variant={variant}
          height={height}
          width={width}
          // color={'black'}
          sx={{ my: spacing , bgcolor: '#D4D4D4',}}
        />
        // </Box>
      ))}
    </Box>

  );
};

export default CommonSkeleton;
