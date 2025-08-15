import { Box, Tab, Tabs, Typography } from "@mui/material";
import React from "react";
import UploadAllFiles from "../files_upload/UploadAllFiles";
import { Styles } from "../../constant/GenericStyles";
import { Lock } from "@mui/icons-material";
import LockOpenIcon from '@mui/icons-material/LockOpen';

const TabPanel = (props) => {
  const { value, index, tabVal, item, height } = props;
  return (
    <div hidden={value !== index} id={`simple-tabpanel-${index}`}>
      {value === index && (
        <Box
          sx={{
            p: 4,
            border: "1px solid #e1e1e1",
            borderRadius: "5px",
            height: '100%' , // set fixed height to 200px
            overflow: "auto",
          }}
        >
          {tabVal(item)}
        </Box>
      )}
    </div>
  );
};

const AllTabs = ({
  tabs,
  value,
  setValue,
  tabVal,
  width,
  top,
  left,
  transform,
  height,
  bidID
}) => {
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <Box
      sx={{
        overflow:'auto',
        // height: height,
        width: width,
      }}
    >
      <Tabs
        sx={{
          // borderBottom: 1,
          // borderColor: 'divider',
          "& .MuiTabs-indicator": {
            backgroundColor: Styles.BackgroundColor, // Customize indicator color
          },
          "& .MuiTab-root": {
            color: Styles.BackgroundColor, // Customize tab text color
          },
          "& .Mui-selected": {
            color: "#fff !important",
            backgroundColor: Styles.BackgroundColor, // Customize selected tab text color
          },
        }}
        value={value}
        onChange={handleChange}
        aria-label="secondary tabs example"
      >
        {tabs.map((item, index) => (
          <Tab
            sx={{
              border: `1px solid ${Styles.BackgroundColor}`,
              borderRadius: "4px",
              padding: "1px 30px !important",
              // backgroundColor:'yellow'
            }}
            value={index + 1}
            label={item}
            icon={item === "Documents"? bidID === null ? <Lock /> : <LockOpenIcon color="inherit"/> : ''} iconPosition="start"
            disabled={item === "Documents" && bidID === null}
          />
        ))}
      </Tabs>
      {tabs.map((item, index) => (
        <TabPanel
          value={value}
          index={index + 1}
          tabVal={tabVal}
          item={item}
        ></TabPanel>
      ))}
      {/* <TabPanel value={value} index={index+1}></TabPanel> */}
    </Box>
    // <h2>content here</h2>
  );
};

export default AllTabs;
