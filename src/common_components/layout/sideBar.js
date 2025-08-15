import { ListItem, ListItemText, Tooltip } from '@mui/material';
import React from 'react';
// import { ListItemIcon, ListItemText, Tooltip } from '@material-ui/core';

const SideBar = props => {
  const { title, img, transform, primary } = props;

  const text = {
    color: '#fff'
  };

  return (
    <React.Fragment>
      <Tooltip title={title} arrow>
        <ListItem>
          <div style={{ width: '100%', height: '100%', transform: transform }}>
            <img
              src={img.src}
              alt={img.alt}
              style={img.style}
            />
          </div>
        </ListItem>
      </Tooltip>
      <ListItemText primaryTypographyProps={{ style: text }} primary={primary} />
    </React.Fragment>
  )
}

export default SideBar;