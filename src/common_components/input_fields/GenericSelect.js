// // import React from 'react';
// // import { FormControl, InputLabel, Select, MenuItem, OutlinedInput } from '@mui/material';
// // import { Styles } from '../../constant/GenericStyles';

// // const GenericSelect = ({ label, value, onChange, options }) => {
// //     return (
// //         <FormControl fullWidth variant="outlined">
// //             <InputLabel
// //                 id={`${label}-select-label`}
// //                 shrink={true} 
// //                 // sx={{  fontSize: "12px",}}
// //                 sx={{
// //                     fontSize: "14px",
// //                     fontWeight: "bold",
// //                     color: "black",
// // }}

// //             >
// //                 {label}
// //             </InputLabel>
// //             <Select
// //                 labelId={`${label}-select-label`}
// //                 id={`${label}-select`}
// //                 value={value}
// //                 onChange={onChange}
// //                 input={<OutlinedInput notched label={label} />} // The 'notched' prop is important to prevent overlap

// //                 label={label}
// //                 // sx={{ padding: "5px 40px 5px 10px", fontSize: "11px", borderRadius: '', height: "33px", maxHeight: "15vh", }}

// //                 sx={{ padding: "5px 40px 5px 10px", fontSize: "12px", borderRadius: '', height: "33px", maxHeight: "", }}

// //             >
// //                 {options.map((option, index) => (
// //                     <MenuItem key={index} value={option.value}>
// //                         {option.label}
// //                     </MenuItem>
// //                 ))}
// //             </Select>
// //         </FormControl>
// //     );
// // };

// // export default GenericSelect;


// import React from 'react';
// import { FormControl, InputLabel, Select, MenuItem, OutlinedInput } from '@mui/material';

// const GenericSelect = ({ label, value, onChange, options }) => {
//     const labelId = `${label}-label`;

//     return (
//         <FormControl fullWidth variant="outlined" size="small">
//             <InputLabel sx={{
//                 fontSize: "13px",
//                 fontWeight: "",
//                 color: "black",
//             }} id={labelId}>{label}</InputLabel>
//             <Select
//                 labelId={labelId}
//                 id={`${label}-select`}
//                 value={value}
//                 onChange={onChange}
//                 label={label}
//                 input={<OutlinedInput label={label} />}
//                 sx={{
//                     fontSize: "12px",
//                     '& .MuiSelect-icon': {
//                         top: '10px', // arrow moved up slightly
//                     },
//                 }}
//             >
//                 {options.map((option, index) => (
//                     <MenuItem key={index} value={option.value}>
//                         {option.label}
//                     </MenuItem>
//                 ))}
//             </Select>
//         </FormControl>
//     );
// };

// export default GenericSelect;



import React from 'react';
import {
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    OutlinedInput,
    IconButton,
    InputAdornment
} from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';

// const GenericSelect = ({ label, value, onChange, options }) => {
//     const labelId = `${label}-label`;

//     return (
//         <FormControl fullWidth variant="outlined" size="small">
//             <InputLabel
//                 id={labelId}
//                 sx={{
//                     fontSize: "13px",
//                     color: "black",
//                     fontFamily:'Inter'
//                 }}
//             >
//                 {label}
//             </InputLabel>
//             <Select
//                 labelId={labelId}
//                 id={`${label}-select`}
//                 value={value}
//                 onChange={onChange}
//                 label={label}
//                 input={
//                     <OutlinedInput
//                         label={label}
//                         sx={{
//                             fontSize: "13px",
//                             color: "black",
//                             fontFamily:'Inter'
//                         }}
//                         endAdornment={
//                             value ? (
//                                 <InputAdornment position="end">
//                                     <IconButton
//                                         size="small"
//                                         onClick={() => {
//                                             onChange({ target: { value: "" } });
//                                         }}
//                                     >
//                                         <ClearIcon fontSize="small" sx={{height:"21px"}} />
//                                     </IconButton>
//                                 </InputAdornment>
//                             ) : null
//                         }
//                     />
//                 }
//                 sx={{
//                     fontSize: "12px",
//                     '& .MuiSelect-icon': {
//                         top: '7px',
//                     },
//                 }}
//             >
//                 {options.map((option, index) => (
//                     <MenuItem key={index} value={option.value}>
//                         {option.label}
//                     </MenuItem>
//                 ))}
//             </Select>
//         </FormControl>
//     );
// };


const GenericSelect = ({ label, value, onChange, options }) => {
  const labelId = `${label}-label`;

  return (
    <FormControl fullWidth variant="outlined" size="small">
      <InputLabel
        id={labelId}
        sx={{
          fontSize: "13px",
          color: "#393E46",
          fontFamily: "Inter"
        }}
      >
        {label}
      </InputLabel>

      <Select
        labelId={labelId}
        id={`${label}-select`}
        value={value}
        onChange={onChange}
        label={label}
        input={
          <OutlinedInput
            label={label}
            sx={{
              fontSize: "13px",
              fontFamily: "Inter",
              backgroundColor: "#FAFAFA",
              height: "10px",
              height: "3px",

              
              borderRadius: "8px",
              "& .MuiOutlinedInput-notchedOutline": {
                borderRadius: "8px"
              }
            }}
            endAdornment={
              value ? (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() =>
                      onChange({ target: { value: "" } })
                    }
                    edge="end"
                    sx={{ marginRight: "8px" }} // <- Add spacing here

                  >
                    <ClearIcon fontSize="small" sx={{ height: "17px" }} />
                  </IconButton>
                </InputAdornment>
              ) : null
            }
          />
        }
        sx={{
          borderRadius: "8px",
          height: "42px",
          
          '& .MuiSelect-select': {
            // padding: "8px 10px",
            fontSize: "12px",
            height: "42px",
            display: "flex",
            alignItems: "center",
            backgroundColor:""
          },
          '& .MuiSelect-icon': {
            top: "50%",
            transform: "translateY(-50%)"
          }
        }}
        // MenuProps={{
        //   PaperProps: {
        //     sx: {
        //       borderRadius: "8px"
        //     }
        //   }
        // }}
      >
        {options.map((option, index) => (
          <MenuItem key={index} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};




export default GenericSelect;




