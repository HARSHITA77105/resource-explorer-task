// import { Autocomplete, TextField } from '@mui/material';
// import React from 'react'
// import styled from 'styled-components';


// export default function GenericAutocomplete({ options, value, style,fieldType, onChange, label,isRequired,placeholder, isReadOnly, ...otherProps }) {



//   console.log(fieldType,"dddddd123")

//   const RequiredIndicator = styled('span')({
//     color: 'red',
//     marginLeft: '3px',
//     marginTop:"2px", // Adjust margin as needed
//     fontSize: '20px', 
//     marginRight:"5px"
//   });

//         return (

//                 <Autocomplete
//                 sx={style}
//                 fieldType={fieldType}
//                   ListboxProps={{
//                     style: { fontSize: '12px', height: (label === "Country" || label === "State" || label === "City")? "9.5vh" : ""},
//                   }}

//                   // fullWidth
//                   // size="small"
//                   // style={{height:"",width:"10vw",borderRadius:""}}
//                 style={{ height: "", borderRadius: "",  }}

//                   clearIcon={null}
//                   disablePortal
//                   readOnly={isReadOnly}
//                   options={options || []}
//                   value={value}
//                   onChange={(e, val) => onChange(val)}


//                   renderInput={(params) => (
//                     <TextField
//                       {...params}
//                       InputProps={{
//                         ...params.InputProps,
//                         style: { padding: "5px 40px 5px 10px", 

//                           fontSize: '14px',

//                           height: "39px", borderRadius: "7px", width: "" },
//                         inputProps: {
//                           ...params.inputProps,
//                           style: {
//                             color: 'black', // Set text color
//                             '&::placeholder': {
//                               // color: 'black', 
//                               // opacity: 1,
//                               fontWeight:"bolder"
//                             },
//                           },
//                         },
//                       }}
//                       InputLabelProps={{
//                         // shrink: fieldType === "expensecategoryname" ||fieldType === "expensetype" ? false : true,
//                         shrink: fieldType === "type" ? false : true,
//                         style: {
//                           // fontSize: "16px",
//                           fontWeight: "bold",
//                           color: "black",
//                           paddingRight:50
//                         }
//                         // style: {fontSize:'12px'},
//                       }}
//                       label={(
//                         <React.Fragment>
//                             {label ? label :""}
//                             {isRequired && <RequiredIndicator>*</RequiredIndicator>}


//                         </React.Fragment>
//                       )}
//                       // label={label}
//                       placeholder={placeholder} 

//                     />
//                   )}
//                   {...otherProps} // Spread any additional props to the underlying Autocomplete component
//                 />
//               );


//       }








//new code


import { Autocomplete, Box, TextField, Typography } from '@mui/material';
import React from 'react'
import styled from 'styled-components';


export default function GenericAutocomplete({ options, value, style, multiline, minRows, fieldType, onChange, label, selectedTenderStatus, isRequired, placeholder, readOnly, ...otherProps }) {



  console.log(onChange, "dddddd123")

  const RequiredIndicator = styled('span')({
    color: '#FF0000',
    marginLeft: '3px',
    marginTop: "2px", // Adjust margin as needed
    fontSize: '12px',
    marginRight: "5px",
    fontWeight: 600
  });



  const typographyStyle = {
    fontSize: "12px",
    fontWeight: 600,
    color: "#171717"

  }



  const labelStyle = {
    // backgroundColor: "#1565c0",
    // color: "#fff",
    fontSize: "12px",
    fontWeight: "bold"
  };


  const AutocompleteStyle = {
    autocomplete: {
      padding: "5px 40px 5px 10px",
      fontSize: "12px",
    },
    textField: {
      padding: "10px 10px 5px 15px",
      fontSize: "12px",
      bordeWidth: '25px'
    },
    marginToField: {
      margin: "0px 10px 0px 20px",
    },
    InputLabelProps: {
      fontSize: "12px",
    },
    MarginTop: {
      marginTop: "15px",
    },
    NumberField: {
      padding: "10px 10px 5px 15px",
      fontSize: "12px",
      textAlign: "right",
    },
  };





  return (

    <Box>
      {/* <Typography sx={{...labelStyle}}>{label}{isRequired && <RequiredIndicator>*</RequiredIndicator>}
      </Typography> */}
      <Typography style={{ fontWeight: "500", fontSize: "12px", color: "#545353", fontFamily: 'Inter' }}>{label}{isRequired && <RequiredIndicator>*</RequiredIndicator>}</Typography>

      <Autocomplete
      // sx={{width:'50%'}}
        sx={{ ...style, marginTop: 1,backgroundColor:' #FAFAFA' }}
        fieldType={fieldType}
        disabled={(selectedTenderStatus === "Completed" || selectedTenderStatus === "Cancelled" || selectedTenderStatus === "Submitted") ? true : false}

        ListboxProps={{
          style: { fontSize: '12px', height: (label === "Country" || label === "State" || label === "City" || label === "Type") ? "9.5vh" : "" },
        }}

        clearIcon={null}
        disablePortal
        readOnly={readOnly}
        options={options || []}
        value={value}
        onChange={(e, val) => onChange(val)}


        renderInput={(params) => (
          <TextField
            {...params}
            // size="small"
            multiline={multiline}
            minRows={minRows}

            ListboxProps={{
              style: AutocompleteStyle.InputLabelProps,
            }}
            // InputProps={{
            //   ...params.InputProps,
            //   readOnly: readOnly,

            //   style: AutocompleteStyle.autocomplete,



            //   inputProps: {
            //     ...params.inputProps,


            //   },
            // }}
            // InputLabelProps={{
            //   shrink: fieldType === "type" ? false : true,

            //   style: AutocompleteStyle.InputLabelProps,



            // }}

            InputProps={{
              ...params.InputProps,
              style: {
                  padding: "5px 40px 5px 10px",
                  fontSize: "12px",
                  height: "39px",
                  borderRadius: "5px",
                  // border:"1px solid #E3E5E8",
                  // width: "70%",
              },
              inputProps: {
                  ...params.inputProps,
                  style: {
                      color: "#393E46",
                      fontFamily: 'Inter',
                      fontWeight: 500,
                      background: " #FAFAFA",
                      fontSize: "12px",

                      // '::placeholder': {
                      //     fontWeight: "bolder"
                      // }
                  }
              }
          }}
          InputLabelProps={{
              style: {
                  fontWeight: "500",
                  fontFamily:'Inter',
                  fontSize:'12px',
                  color: "#393E46",
                  paddingRight: 50
              }
          }}

            placeholder={placeholder}

          />
        )}
        {...otherProps}
      />


    </Box>

  );


}

