// // import * as React from 'react';
// // import { Autocomplete, TextField, Chip, Box } from '@mui/material';
// // import { styled } from '@mui/system';


// // const CustomAutocomplete = styled(Autocomplete)(({ theme }) => ({
// //     '.MuiAutocomplete-inputRoot': {
// //         flexWrap: 'nowrap',   // Prevent chips from wrapping onto the next line
// //         overflowX: 'auto',    // Enable horizontal scrolling
// //         height: '40px',       // Set the fixed height to 40px
// //     },
// //     '.MuiInputBase-root': {
// //         paddingTop: 0,        // Adjust padding for height consistency
// //         paddingBottom: 0,
// //         minHeight: '40px',    // Ensure the input area respects the height
// //     },
// //     '.MuiAutocomplete-input': {
// //         minWidth: 50,         // Ensure input area stays small when chips are added
// //         flexShrink: 0,        // Shrinks the input field as chips are added
// //         padding: '0px 6px',   // Adjust padding to fit within the 40px height
// //     },
// //     '.MuiAutocomplete-tag': {
// //         whiteSpace: 'nowrap',
// //         maxHeight: '40px',    // Ensure the chips don't expand beyond 40px
// //     },
// //     '&::-webkit-scrollbar': {
// //         display: 'none',      // Hide scrollbar for Chrome, Safari, and Edge
// //     },
// //     'scrollbar-width': 'none',  // Hide scrollbar for Firefox
// // }));

// // const ScrollContainer = styled(Box)({
// //     display: 'flex',
// //     overflowX: 'auto',      // Allow horizontal scrolling
// //     overflowY: 'hidden',
// //     maxHeight: '40px',      // Set the container's height to match the TextField
// //     width: '100%',
// //     '&::-webkit-scrollbar': {
// //         display: 'none',      // Hide scrollbar for Chrome, Safari, and Edge
// //     },
// //     scrollbarWidth: 'none', // Hide scrollbar for Firefox
// // });

// // const options = ['Apple', 'Banana', 'Cherry', 'Date', 'Fig', 'Grapes', 'Mango', 'Orange'];

// // export default function MultiSelectAutocomplete() {
// //     const [selectedValues, setSelectedValues] = React.useState([]);

// //     const handleChange = (event, newValue) => {
// //         setSelectedValues(newValue);
// //     };

// //     return (
// //         <CustomAutocomplete
// //             multiple
// //             options={options}
// //             value={selectedValues}
// //             onChange={handleChange}
// //             renderTags={(selected, getTagProps) => (
// //                 <ScrollContainer>
// //                     {selected.map((option, index) => (
// //                         <Chip
// //                             key={option}
// //                             label={option}
// //                             {...getTagProps({ index })}
// //                             sx={{ marginRight: '8px',backgroundColor:"lightgrey" }}
// //                             // onDelete={() => {
// //                             //     const newSelectedValues = selectedValues.filter((val) => val !== option);
// //                             //     setSelectedValues(newSelectedValues);
// //                             // }}
// //                         />
// //                     ))}
// //                 </ScrollContainer>
// //             )}
// //             renderInput={(params) => (
// //                 <TextField
// //                     {...params}
// //                     label="Team Members"
// //                     sx={{ width: '100%',color:"black" }}
// //                 />
// //             )}
// //         />
// //     );
// // }



// //2nd

// import React, { useState } from 'react';
// import { Autocomplete } from '@mui/material';
// import TextField from '@mui/material/TextField';
// import styled from 'styled-components';

// const MultiSelectAutocomplete = ({
//     options,
//     label ="Team Members",
//     value,
//     onChange,
//     error,
//     helperText,
//     isRequired
// }) => {

//     const RequiredIndicator = styled('span')({
//         color: 'red',
//         marginLeft: '3px',
//         marginTop: "2px", // Adjust margin as needed
//         fontSize: '20px',
//         marginRight:"8px"
//     });









//     return (
//         <Autocomplete
//             multiple
//             options={options || []}
//             ListboxProps={{
//                 style: { fontSize: '12px' },
//             }}
//             value={value || []}
//             size="small"
//             getOptionLabel={(option) => (option ? option.name : "")}
//             onChange={(event, newValue) => onChange(newValue)}
//             renderInput={(params) => (
//                 <TextField
//                     {...params}
//                     // label={
//                     //     <>
//                     //         {label}
//                     //         <span style={{ color: "red",fontSize:"1.5rem",marginLeft:-3,marginTop:2 }}>*</span>
//                     //     </>
//                     // }
//                     label={(
//                         <React.Fragment>
//                             {label}
//                             {isRequired && <RequiredIndicator>*</RequiredIndicator>}
//                         </React.Fragment>
//                     )}

                    

                    
//                     variant="outlined"
//                     // error={error}
//                     // helperText={helperText}

                    
//                     InputLabelProps={{
//                         shrink: true,
//                         style: {
//                             // fontSize: "16px",
//                             fontWeight: "bold",
//                             color: "black"
//                         }

//                     }}
//                     InputProps={{
//                         ...params.InputProps,
//                         style: {
//                             padding: "5px 40px 5px 10px",

//                             fontSize: '14px',
//                             color:"red",

//                             height: "39px", borderRadius: "7px", width: ""
//                         },
//                         inputProps: {
//                             ...params.inputProps,
//                             style: {
//                                 color: 'black', // Set text color
//                                 '&::placeholder': {
//                                     // color: 'black', 
//                                     // opacity: 1,
//                                     fontWeight: "bolder"
//                                 },
//                             },
//                         },
//                     }}

                    
//                 />
//             )}
//         />
//     );
// };

// export default MultiSelectAutocomplete;


import React from 'react';
import { Autocomplete, TextField, Chip, Tooltip, Box } from '@mui/material';
import styled from 'styled-components';

const MultiSelectAutocomplete = ({
    options,
    label = "Team Members",
    value,
    onChange,
    error,
    helperText,
    isRequired,
    ...autocompleteProps
}) => {

    console.log("autocompleteProps : ", autocompleteProps)

    const RequiredIndicator = styled('span')({
        color: 'red',
        marginLeft: '3px',
        fontSize: '20px',
        marginRight: '8px'
    });

    const renderTags = (selected, getTagProps) => {
        console.log(selected, "firstFour")
        if (selected.length <= 4) {
            return selected.map((option, index) => (
                <Chip
                    key={option.name}
                    label={option.fullName}
                    {...getTagProps({ index })}
                    sx={{ marginRight: '4px', backgroundColor: 'lightgrey', color: 'black' }}
                />
            ));
        }

        const firstFour = selected.slice(0, 4);
        const remainingNames = selected.slice(4).map(option => option.name).join(', ');


        

        return (
            <Box display="flex" alignItems="center">
                {firstFour.map((option, index) => (
                    <Chip
                        key={option.name}
                        label={option.name}
                        {...getTagProps({ index })}
                        sx={{ marginRight: '4px', backgroundColor: 'lightgrey', color: 'black' }}
                    />
                ))}
                <Tooltip title={remainingNames}>
                    <Chip
                        label={`+${selected.length - 4} more`}
                        sx={{ backgroundColor: 'lightgrey', cursor: 'pointer', color: 'black' }}
                    />
                </Tooltip>
            </Box>
        );
    };

    return (
        <Autocomplete
            multiple
            options={options || []}
            ListboxProps={{
                style: { fontSize: '12px' },
            }}
            value={value || []}
            size="small"
            getOptionLabel={(option) => option.name || ""}
            onChange={(event, newValue) => onChange(newValue)}
            renderTags={renderTags}
            renderInput={(params) => {

                console.log("somya master autocomplete renderInput : ", params)

                return (
                    <TextField
                        {...params}
                        label={
                            <React.Fragment>
                                {label}
                                {isRequired && <RequiredIndicator>*</RequiredIndicator>}
                            </React.Fragment>
                        }
                        variant="outlined"
                        error={error}
                        helperText={helperText}
                        InputLabelProps={{
                            shrink: true,
                            style: { fontWeight: 'bold', color: 'black' },
                        }}
                        InputProps={{
                            ...params.InputProps,
                            style: {
                                padding: "5px 10px",
                                fontSize: '14px',
                                height: "39px",
                                borderRadius: "7px"
                            },
                            inputProps: {
                                ...params.inputProps,
                                style: {
                                    color: 'black',
                                },
                            },
                        }}
                    />
                )
            }}

            {...autocompleteProps} 
        />
    );
};

export default MultiSelectAutocomplete;





