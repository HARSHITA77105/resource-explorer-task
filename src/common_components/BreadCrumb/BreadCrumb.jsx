import React from 'react';
import { Breadcrumbs, Link, Typography } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const Breadcrumb = ({ items = [] }) => {
  if (!items.length) return null;

  return (
    <Breadcrumbs
      separator={<NavigateNextIcon fontSize="small" />}
      aria-label="breadcrumb"
      sx={{
        '& ol': {
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          columnGap: '4px', // controls spacing between items
        },
        '& li': {
          margin: 0,
        },
      }}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return isLast ? (
          <Typography
            key={index}
            sx={{
              color: '#1976d2', // MUI blue
              fontWeight: 500,
              cursor: 'default'
            }}
          >
            {item.label}
          </Typography>
        ) : (
          <Link
            key={index}
            underline="hover"
            color="inherit"
            href={item.href}
            sx={{ fontWeight: 400 }}
          >
            {item.label}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
};

export default Breadcrumb;
