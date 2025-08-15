// import { Divider, InputAdornment, TextField } from '@mui/material'
// import React from 'react'
// import { Styles } from '../../constant/GenericStyles'
// import styled from 'styled-components'
// import LocationOnIcon from '@mui/icons-material/LocationOn';

// const GenericTextfield = ({ styles, fieldName, placeholder, value, variant, onChangeHandle = () => { }, fieldtype,isRequired,multiline, ...otherProps}) => {
//   console.log(value,"generictextfieldvalue")

//   const RequiredIndicator = styled('span')({
//     color: 'red',
//     marginLeft: '3px',
//     marginTop: "2px", // Adjust margin as needed
//     fontSize: '20px',
//   });



//   return (
//     <TextField
//     type={fieldtype}
//     fullWidth
//       disabled={fieldName === "GPS Coordinates"}
//     // error={storeRequiredField}
//     inputProps={{
//       style: { padding: "5px 10px 5px 10px", fontSize: Styles.FontSize, borderWidth: '5px', height: "30px",maxHeight:"15vh"},

//     }}
//     // inputProps={{ }}
//     InputLabelProps={{

//       // shrink: fieldtype === "expensename" || fieldtype === "expensedescription" || fieldtype === "expenseamount" || placeholder === "expense date" ? false : true,
//       // disableUnderline:fieldtype === "date" ?  true : false,
//       shrink:true,

//       style: {
//         fontSize: "16px",
//         fontWeight:"bold",
//         color:"black",

//       }
//     }}
//       InputProps={{
//         style: {
//           borderRadius: "10px",
//         },
//         endAdornment: (
//           <InputAdornment position="end">
//             {fieldName === "GPS Coordinates" &&
//             (
//               <div style={{ backgroundColor: '', padding: '5px',display:"flex",flexDirection:"row" }}>
//                 {/* Custom Div */}
//                 {/* <Divider
//                   orientation="vertical"
//                   flexItem
//                   style={{
//                     height: '32px',
//                     marginLeft: '10px',
//                     marginRight: '10px'
//                   }}
//                 /> */}

//                 <LocationOnIcon />
//               </div>

//             )}

//           </InputAdornment>
//         )
//       }}
//     sx={styles}
//     multiline={multiline}
//     minRows={3}
//     size="small"
//     variant={variant || "outlined"}
//     // label={fieldName}
//       label={(
//         <React.Fragment>
//           {fieldName}
//           {isRequired && <RequiredIndicator>*</RequiredIndicator>}
//         </React.Fragment>
//       )}
//     placeholder={placeholder}
//     {...otherProps}
//     value={value}
//     onChange={(e) => onChangeHandle(e.target.value)}
//   />
//   )
// }

// export default GenericTextfield







//new code

import { Box, Divider, InputAdornment, TextField, Typography } from '@mui/material'
import React from 'react'
import { Styles } from '../../constant/GenericStyles'
import styled from 'styled-components'
import LocationOnIcon from '@mui/icons-material/LocationOn';

const GenericTextfield = ({ styles, readOnly, typographyStyle, minRows, fieldName, placeholder, value, variant, onChangeHandle = () => { }, fieldtype, selectedTenderStatus, isRequired, multiline, ...otherProps }) => {
  console.log(selectedTenderStatus, "generictextfieldvalue")

  const RequiredIndicator = styled('span')({
    color: 'red',
    marginLeft: '3px',
    marginTop: "2px", // Adjust margin as needed
    fontSize: '12px',
  });



  const AutocompleteStyle = {
    autocomplete: {
      padding: "5px 40px 5px 10px",
      fontSize: "12px",
    },
    textField: {
      padding: "10px 10px 5px 15px",
      fontSize: "12px",
      bordeWidth: '1px'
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



  const labelStyle = {
    // backgroundColor: "#1565c0",
    // color: "#fff",
    fontSize: "12px",
    fontWeight: "bold"
  };








  return (
    <>

      {(fieldName === "Opening Date" || fieldName === "Closing Date") ?
      

        <TextField
          sx={{
            ...styles,
            backgroundColor: '#FAFAFA',



            // border: '1px solid #E3E5E8',
            // marginTop: 1
          }}


          type={fieldtype}
          // fullWidth
          disabled={fieldName === "GPS Coordinates"}
          inputProps={{

            style: {
              padding: "10px 10px 10px 10px", fontSize: '12px', borderWidth: '5px', height: "20px", color: "#393E46", fontWeight: 500, fontFamily: "Inter", background: " #FAFAFA"
            },

            // style: AutocompleteStyle.textField,

          }}

          // error={storeRequiredField}
          // inputProps={{
          //   style: { padding: "5px 10px 5px 10px", fontSize: "11px", borderWidth: '', height: "33px", maxHeight: "" },

          // }}
          // inputProps={{ }}
          InputLabelProps={{
            // style: AutocompleteStyle.InputLabelProps,
            // shrink: true,

            shrink: true,

            style: {
              fontSize: "15px",
              fontWeight: "500",
              fontFamily: "Inter",
              color: "#4A4A4A",

            }

          }}
          InputProps={{
            style: {
              // borderRadius: "10px",
              readOnly: readOnly,
              borderRadius: "8px",


            },
            endAdornment: (
              <InputAdornment position="end">
                {fieldName === "GPS Coordinates" &&
                  (
                    <div style={{ backgroundColor: '', padding: '5px', display: "flex", flexDirection: "row" }}>


                      <LocationOnIcon />
                    </div>

                  )}

              </InputAdornment>
            )
          }}
          // sx={styles}
          // sx={{
          //   // padding: "10px 10px 5px 15px",
          //   fontSize: "12px",
          //   bordeWidth: '1px'
          // }}
          // sx={AutocompleteStyle.textField}
          multiline={multiline}
          minRows={3}
          size="small"
          variant={variant || "outlined"}
          // label={fieldName}
          label={(
            <React.Fragment>
              {fieldName}
              {isRequired && <RequiredIndicator>*</RequiredIndicator>}
            </React.Fragment>
          )}
          placeholder={placeholder}
          {...otherProps}
          value={value}
          onChange={(e) => onChangeHandle(e.target.value)}
        />


        :


        <Box>

          {/* <Typography sx={{
            ...labelStyle,  // Spread styles from props
            ...typographyStyle
            // fontWeight: typographyStyle?.fontWeight || 600,
            // color: typographyStyle?.color || "#171717",
          }}>{fieldName}{isRequired && <RequiredIndicator>*</RequiredIndicator>}
          </Typography> */}

          <Typography style={{ fontWeight: "500", fontSize: "12px", color: "#545353", fontFamily: 'Inter' }}>{fieldName}{isRequired && <RequiredIndicator>*</RequiredIndicator>}</Typography>


          <TextField

            sx={{
              ...styles,
              backgroundColor: '#FAFAFA',

              marginTop: 1,
              "& input::-webkit-calendar-picker-indicator": {
                // filter: "invert(30%) sepia(1) saturate(1000%) hue-rotate(180deg)",
                fontSize: "15px",
                cursor: "pointer",
                // transform: "scale(1.5)", // 🔥 Enlarges the icon
                // marginRight: "5px",
              },
            }}

            // size="small"
            type={fieldtype}
            // fullWidth

            disabled={(fieldName === "GPS Coordinates" || selectedTenderStatus === "Completed" || selectedTenderStatus === "Cancelled" || selectedTenderStatus === "Submitted") ? true : false}
            // error={storeRequiredField}
            inputProps={{

              style: {
                padding: "10px 10px 10px 10px", fontSize: '12px', borderWidth: '5px', height: "20px", color: "#393E46", fontWeight: 500, fontFamily: "Inter", background: " #FAFAFA"
              },

              // style: AutocompleteStyle.textField,


            }}
            // inputProps={{ }}
            InputLabelProps={{
              // style: AutocompleteStyle.InputLabelProps,
              // shrink: true,

              shrink: true,

              style: {
                fontSize: "16px",
                fontWeight: "bold",
                color: "#4A4A4A",

              }


            }}
            InputProps={{
              style: {
                borderRadius: "8px",
                // border: '1px solid #E3E5E8',

                // border: "1px solid #E3E5E8",
                // disableUnderline: true,
                //    width:'70%'
              },


              endAdornment: (
                <InputAdornment position="end">
                  {fieldName === "GPS Coordinates" &&
                    (
                      <div style={{ backgroundColor: '', padding: '5px', display: "flex", flexDirection: "row" }}>
                        <LocationOnIcon />
                      </div>

                    )}

                </InputAdornment>
              )
            }}
            // sx={styles}
            multiline={multiline}
            minRows={minRows}
            // size="small"
            variant={variant || "outlined"}

            placeholder={placeholder}
            {...otherProps}
            value={value}
            onChange={(e) => onChangeHandle(e.target.value)}
          />



        </Box>




      }



    </>




  )
}

export default GenericTextfield





