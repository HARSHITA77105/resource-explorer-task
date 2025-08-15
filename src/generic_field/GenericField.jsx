// import React, { useEffect, useState } from "react";
// import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box, Grid, Button, FormControlLabel, Switch, IconButton, Typography, TextField, Autocomplete } from "@mui/material";
// import TitleHeading from "../common_components/heading/TitleHeading";
// import { Styles } from "../constant/GenericStyles";
// import styled from "styled-components";
// import GenericTextfield from "../common_components/input_fields/GenericTextfield";
// import GenericAutocomplete from "../common_components/input_fields/GenericAutocomplete";
// import { AddCircle, ConstructionOutlined } from "@mui/icons-material";
// import GenericFieldData from "./GenericFieldData";
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import EditIcon from '@mui/icons-material/Edit';
// import { LabelConfigurationAction } from "../actions/LabelConfigurationAction";
// import { setSnackBarData } from "../redux/SnackBarSlice";
// import { useDispatch } from "react-redux";

// const GenericField = () => {

//     const dispatch = useDispatch()

//     const [tableData, setTableData] = useState([])
//     const [allEntityData, setAllEntityData] = useState([])
//     const [selectedEntity, setSelectedEntity] = useState('')
//     const [formData, setFormData] = useState({
//         fieldName: '',
//         fieldType: '',
//         placeholderText: '',
//         characters: '',
//         options: [],
//         rawOptions: '',
//         primary: false,
//         mandatory: false,

//     });


//     const [selectedRow, setSelectedRow] = useState("")


//     const [fieldType, setFieldType] = useState(['text', 'dropdown', 'file'])
//     const [selectedFieldType, setSelectedFieldType] = useState('')


//     const [createdFieldTypes, setCreatedFieldTypes] = useState([]);




//     const [selectedType, setSelectedType] = useState('');

//     const [loading, setLoading] = useState(false)
//     const [uploadInProgress, setUploadInProgress] = useState(false); // Flag to manage upload state





//     const headers = [ "Field Type","Field Name", "Placeholder Text", "Characters", "Options",  "Mandatory", ""];

//     const tableHeaders = ["Status", "Field Name", "Field Type", "Placeholder Text", "Characters",  "Mandatory", ""];


//     const availableFieldTypes = fieldType.filter(type => !createdFieldTypes.includes(type));

//     const storedTenderDetails = JSON.parse(localStorage.getItem('tenderDetails'));
//     const selectedTenderStatus = storedTenderDetails?.status?.name

//     // const headers = ["Field Name", "Field Type", "Placeholder Text", "Characters", "Options",  "Mandatory","File", ""];

//     // const tableHeaders = ["Status", "Field Name", "Field Type", "Placeholder Text", "Characters","Mandatory","File", ""];

//     // const rowData = ["Data 1", "Data 2", "Data 3", "Data 4", "Data 5", "Data 6", "Data 7"];

//     const handleTypeChange = (value) => {
//         console.log('Selected Value:', value); // Debugging line to check if value is correct
//         setSelectedType(value); // Update state with the selected value
//     };


//     const handleEntityChange = (value) => {
//         setSelectedEntity(value)
//         setFormData({
//             fieldName: '',
//             fieldType: '',
//             placeholderText: '',
//             characters: '',
//             options: '',
//             // primary: false,
//             mandatory: false,

//         });
//     };




//     const handleFieldNameChange = (e) => {
//         debugger

//         setFormData((prevData) => ({
//             ...prevData,
//             fieldName: e.target.value,
//         }));
//     };

//     const handleFieldTypeChange = (value) => {

//         setFormData((prevData) => ({
//             ...prevData,
//             fieldType: value,
//         }));
//     };

//     const handlePlaceholderTextChange = (e) => {
//         setFormData((prevData) => ({
//             ...prevData,
//             placeholderText: e.target.value,
//         }));
//     };

//     const handleCharactersChange = (value) => {
//         setFormData((prevData) => ({
//             ...prevData,
//             characters: value,
//         }));
//     };

//     // const handleOptionsChange = (event) => {
//     //     const value = event.target.value;
//     //     // Split the value by commas and remove leading/trailing spaces from each option
//     //     const optionsArray = value.split(',').map(item => item.trim()).filter(item => item !== "");
//     //     setFormData((prevData) => ({
//     //         ...prevData,
//     //         options: optionsArray, // Save the array in the formData
//     //     }));
//     // };


//     const handleOptionsChange = (event) => {
//         const value = event.target.value;
//         console.log(value, "ddddddddddddddddddd")

//         setFormData((prevData) => ({


//             ...prevData,
//             rawOptions: value,
//             options: value.split(',').map(item => item.trim()).filter(item => item !== ""), // Process into an array
//         }));
//     };











//     const handlePrimaryChange = (e) => {
//         setFormData((prevData) => ({
//             ...prevData,
//             primary: e.target.checked,
//         }));
//     };

//     const handleMandatoryChange = (e) => {
//         setFormData((prevData) => ({
//             ...prevData,
//             mandatory: e.target.checked,
//         }));
//     };



//     const handleFileChange = (e) => {
//         setFormData((prevData) => ({
//             ...prevData,
//             file: e.target.checked,
//         }));
//     };


//     // const updatePayload = () => {
//     //     const payload = {

//     //         fieldName: formData.fieldName,
//     //         fieldType: formData.fieldType,
//     //         placeholderText: formData.placeholderText,
//     //         characters: formData.characters,
//     //         primary: formData.primary,
//     //         mandatory: formData.mandatory,
//     //     };


//     //     return payload;
//     // };







//     // const addUpdateLabelConfig = async () => {
//     //     const payload = updatePayload();
//     //             console.log(payload,"updatepayload")


//     //     try {
//     //         setLoading(true);
//     //         const res = await LabelConfigurationAction.addUpdateLabelConfig(payload);

//     //         if (res?.status === 200) {
//     //             dispatch(
//     //                 setSnackBarData({
//     //                     open: true,
//     //                     msg: res?.message,
//     //                     severity: "success",
//     //                 })
//     //             );
//     //         } else {
//     //             dispatch(
//     //                 setSnackBarData({
//     //                     open: true,
//     //                     msg: res?.response?.data?.message,
//     //                     severity: "error",
//     //                 })
//     //             );
//     //         }
//     //     } catch (error) {
//     //         console.error("Upload failed", error);
//     //         dispatch(
//     //             setSnackBarData({
//     //                 open: true,
//     //                 msg: `Upload failed: ${error.message}`,
//     //                 severity: 'error',
//     //             })
//     //         );
//     //     } finally {
//     //         setLoading(false);
//     //     }
//     // };


//     const addUpdateLabelConfig = async () => {


//         if (formData.fieldType === "File") {
//             setCreatedFieldTypes(prev => [...prev, "File"]);
//         }




//         if (!formData.fieldName.trim() && !formData.fieldType === "File") {
//             dispatch(setSnackBarData({
//                 open: true,
//                 msg: "Field Name cannot be empty",
//                 severity: "error",
//             }));
//             setLoading(false); // Stop loading
//             setUploadInProgress(false); // Ensure button is enabled
//             return;
//         }


//         if (!formData.fieldType) {
//             dispatch(setSnackBarData({
//                 open: true,
//                 msg: "Choose field type",
//                 severity: "error",
//             }));
//             setLoading(false); // Stop loading
//             setUploadInProgress(false); // Ensure button is enabled
//             return;
//         }



//         if (!formData.placeholderText.trim() && !formData.fieldType === "file") {
//             dispatch(setSnackBarData({
//                 open: true,
//                 msg: "Placeholder cannot be empty",
//                 severity: "error",
//             }));
//             setLoading(false); // Stop loading
//             setUploadInProgress(false); // Ensure button is enabled
//             return;
//         }



//         if (formData.fieldType === "text" && !formData.characters.trim()) {
//             dispatch(setSnackBarData({
//                 open: true,
//                 msg: "Enter Characters",
//                 severity: "error",
//             }));
//             setLoading(false); // Stop loading
//             setUploadInProgress(false); // Ensure button is enabled
//             return;
//         }


//         if (formData.fieldType === "dropdown" && formData.options.length === 0) {
//             dispatch(setSnackBarData({
//                 open: true,
//                 msg: "Enter Options",
//                 severity: "error",
//             }));
//             setLoading(false); // Stop loading
//             setUploadInProgress(false); // Ensure button is enabled
//             return;
//         }









//         console.log(formData, "formDataHarshita")




//         const payload = {
//             tenderId: localStorage.getItem("selectedTenderId"), // Replace with actual tenderId if dynamic
//             formDataConfigList: [
//                 {
//                     id: selectedEntity?.id ? selectedEntity?.id : null, // Use the selected entity's ID if available
//                     entityName: selectedEntity?.entityName || "Default Entity", // Fallback for safety
//                     fieldDtoRequest: [
//                         {
//                             id: selectedRow?.id,
//                             fieldName: formData.fieldType === "file" ? "Upload File" : formData.fieldName,
//                             fieldType: formData.fieldType,
//                             isRequired: formData.mandatory,
//                             placeHolderValue: formData.placeholderText,
//                             characters: formData.fieldType === "text" ? formData.characters : "",
//                             options: formData.fieldType === "dropdown" ? formData.options : null,
//                             order: 1,
//                         },

//                     ],
//                 },
//             ],
//         };

//         console.log(payload, "Generated Payload");

//         try {
//             setLoading(true);
//             const res = await LabelConfigurationAction.addUpdateLabelConfig(payload);

//             if (res?.status === 200) {
//                 getLabelConfigList(selectedEntity?.id)
//                 setFormData({
//                     fieldName: '',
//                     fieldType: '',
//                     placeholderText: '',
//                     characters: '',
//                     options: '',
//                     // primary: false,
//                     mandatory: false,
//                 });
//                 setSelectedRow("")
//                 // setSelectedEntity('')

//                 dispatch(
//                     setSnackBarData({
//                         open: true,
//                         msg: res?.message,
//                         severity: "success",
//                     })
//                 );
//             } else {
//                 dispatch(
//                     setSnackBarData({
//                         open: true,
//                         msg: res?.message,
//                         severity: "error",
//                     })
//                 );
//             }
//         } catch (error) {
//             console.error("Upload failed", error);
//             dispatch(
//                 setSnackBarData({
//                     open: true,
//                     msg: `Upload failed: ${error.message}`,
//                     severity: "error",
//                 })
//             );
//         } finally {
//             setLoading(false);
//         }
//     };






//     let rowData = [



//         <Autocomplete



//         disabled={!selectedEntity }
//         options={fieldType}
//         value={formData.fieldType}
//         onChange={(event, newValue) => handleFieldTypeChange(newValue)}
//         renderInput={(params) => (
//             <TextField
//                 {...params}
//                 InputProps={{
//                     ...params.InputProps,
//                     style: {
//                         padding: "2px 40px 5px 10px",

//                         fontSize: '14px',

//                         height: "39px", borderRadius: "7px", width: ""
//                     },
//                     inputProps: {
//                         ...params.inputProps,
//                         style: {
//                             color: 'black', // Set text color
//                             '&::placeholder': {
//                                 // color: 'black', 
//                                 // opacity: 1,
//                                 fontWeight: "bolder"
//                             },
//                         },
//                     },
//                 }}
//                 InputLabelProps={{
//                     // shrink: fieldType === "expensecategoryname" ||fieldType === "expensetype" ? false : true,
//                     shrink: fieldType === "type" ? false : true,
//                     style: {
//                         // fontSize: "16px",
//                         fontWeight: "bold",
//                         color: "black",
//                         paddingRight: 50
//                     }
//                     // style: {fontSize:'12px'},
//                 }}
//                 // label={(
//                 //     <React.Fragment>
//                 //         {label ? label : ""}
//                 //         {isRequired && <RequiredIndicator>*</RequiredIndicator>}


//                 //     </React.Fragment>
//                 // )}
//                 // label={label}
//                 placeholder={"Type"}

//             />
//         )}
//     />,

//         <TextField
//             disabled={!selectedEntity ||  (formData.fieldType === "file") || !formData.fieldType }
//             placeholder="Name"
//             value={formData.fieldName}
//             onChange={handleFieldNameChange}


//             inputProps={{
//                 style: { padding: "5px 10px 5px 10px", fontSize: "12px", borderWidth: '5px', height: "30px", maxHeight: "15vh" },

//             }} 


//             />,


//         <TextField
//             disabled={!selectedEntity || formData.fieldType === "file"}
//             placeholder="Text"
//             value={formData.placeholderText}
//             onChange={handlePlaceholderTextChange}


//             inputProps={{
//                 style: { padding: "5px 10px 5px 10px", fontSize: Styles.FontSize, borderWidth: '5px', height: "30px", maxHeight: "15vh" },

//             }} />,

//             <TextField
//             disabled={formData.fieldType === "dropdown" || formData.fieldType === "file" || !selectedEntity}
//             placeholder="20"
//             value={formData.characters}
//             onChange={(e) => {
//                 const value = e.target.value;
//                 const sanitizedValue = value.replace(/[0-9]/g, ''); // Remove all digits
//                 handleCharactersChange(sanitizedValue);
//             }}
//             style={{ backgroundColor: "" }}
//             inputProps={{
//                 maxLength: 255, // just for safety, restricts typing further in some browsers
//                 style: {
//                     padding: "5px 10px",
//                     fontSize: Styles.FontSize,
//                     borderWidth: '5px',
//                     height: "30px",
//                     maxHeight: "15vh",
//                     width: "100px"
//                 },
//             }}
//         />
//         ,



//         // <TextField
//         //     disabled={formData.fieldType === "text"}

//         //     placeholder="20"
//         //     value={formData.options}
//         //     onChange={handleOptionsChange}
//         //     style={{ backgroundColor: "", }}


//         //     inputProps={{
//         //         style: { padding: "5px 10px 5px 10px", fontSize: Styles.FontSize, borderWidth: '5px', height: "30px", maxHeight: "15vh", width: "100px" },

//         //     }} />,
//         // <TextField
//         //     disabled={formData.fieldType === "text"}
//         //     placeholder="Enter options separated by commas"
//         //     value={formData.options || ""} // Ensure it's a string
//         //     onChange={handleOptionsChange}
//         //     style={{ backgroundColor: "" }}
//         //     inputProps={{
//         //         style: { padding: "5px 10px 5px 10px", fontSize: Styles.FontSize, borderWidth: '5px', height: "30px", maxHeight: "15vh", width: "100px" },
//         //     }}
//         // />,



//         <TextField
//             disabled={formData.fieldType === "text" || formData.fieldType === "file" || !selectedEntity}
//             placeholder="Enter options"
//             value={formData.rawOptions || ""} // Use rawOptions for controlled input
//             onChange={handleOptionsChange}
//             style={{ backgroundColor: "" }}
//             inputProps={{
//                 style: {
//                     padding: "5px 10px 5px 10px",
//                     fontSize: Styles.FontSize,
//                     borderWidth: '5px',
//                     height: "30px",
//                     maxHeight: "15vh",
//                     width: "100px"
//                 },
//             }}
//         />,







//         // <FormControlLabel
//         //     control={<Switch checked={formData.primary} onChange={handlePrimaryChange} sx={{ m: 1 }} defaultChecked />}
//         //     label=""
//         // />,

//         <FormControlLabel
//             control={<Switch checked={formData.mandatory} onChange={handleMandatoryChange} sx={{ m: 1 }} defaultChecked />}
//             label=""
//         />
//         ,


//         // <FormControlLabel
//         //     control={<Switch checked={formData.file} onChange={handleFileChange} sx={{ m: 1 }} defaultChecked />}
//         //     label=""
//         // />,


//         <Button onClick={addUpdateLabelConfig} style={{ textTransform: "none", fontSize: '1rem', color: "#2196f3" }}><IconButton style={{ color: "#2e86c1" }}><AddCircle /></IconButton>{selectedRow ? "Update" : "Add"}</Button>
//     ];




//     const getAllEntityList = async () => {
//         const res = await LabelConfigurationAction.getAllEntityList();
//         if (res) {
//             setAllEntityData(res?.data);
//             // console.log(res)
//         }
//     };




//     const getLabelConfigList = async () => {

//         const res = await LabelConfigurationAction.getLabelConfigList(selectedEntity?.id);
//         if (res) {
//             setTableData(res?.data?.[0]?.fieldDtoResponse);
//             // console.log(res)
//         }
//     };



//     const handleEdit = (row) => {

//         console.log(row, "row inside handleedit")
//         setSelectedRow(row)
//         const optionsString = row?.options?.join(", ") || ''; // If options is not empty, join them with commas

//         setFormData({


//             fieldName: row?.fieldName || '',
//             fieldType: row?.fieldType || '',
//             placeholderText: row?.placeHolderValue || '',
//             characters: row?.characters || '',
//             rawOptions: optionsString,
//             options: row?.options || '',
//             // primary: row?.required || false,
//             mandatory: row?.required || false,
//         });
//     };








//     //table styling


//     const TableHeaderColor = {
//         // backgroundColor: HeaderColor,
//         // color: "black",
//         fontSize: "14px",
//         fontWeight: 500,
//         fontFamily: "Inter"
//         // fontWeight: 'bold',
//         // textAlign: "left",
//         // borderColor: HeaderColor
//     };




//     const StyledTableRow = styled(TableRow)(({ theme }) => ({


//         // '&:nth-of-type(odd)': {
//         //     backgroundColor: "white",
//         // },
//         // // hide last border
//         // '&:last-child td, &:last-child th': {
//         //     border: 0,
//         // },


//         "&:last-child": {
//             borderRight: "none !important", // Remove border for the last column
//         },
//         "&:nth-of-type(even)": {
//             // backgroundColor: "#d7d7d7cf",
//             margin: 10,
//             maxHeight: 32,

//         },

//         // padding: "0xp 10px",
//         fontSize: 12,
//         margin: 10,
//         borderCollapse: "separate",
//         borderSpacing: "0px 4px",
//         // backgroundColor: '#e0e0e0'
//         // border: "3px solid #000",
//         borderRadius: 10,
//         borderBottom: 0,
//         border: "0px, 1px, 1px, 1px solid #E3E5E8",
//         // borderWidth: "0px, 1px, 1px, 1px",




//         //   backgroundColor: Styles.BackgroundColor,








//     }));


//     const StyledTableCell = styled(TableCell)(({ theme }) => ({
//       backgroundColor: '#F4F4F6',
//       color: '#737373',
//       fontFamily: "Inter !important",
//       // fontFamily: "poppins",
//       // padding:"14px 18px !important",
//       // padding: "0px 55px 0px 20px !important",
//       height: "45px !important",


//       // height:"70px",

//       // borderBottom: "20px solid white",

//       fontWeight: 500,
//       // fontSize: "1rem"
//       fontSize: '12px'



//     }));






















//     const StyledTableCell1 = styled(TableCell)(({ theme }) => ({



//         // height: "30px !important",
//         // // padding: "0px !important",  


//         // padding: "0px 55px 0px 20px !important",
//         // fontSize: "12px !important",
//         // // height: '35px',
//         // // padding:5
//         // // border: "1px solid #00000042",
//         // // padding: "0px 55px 0px 20px",
//         // borderLeft: "none",
//         // borderRight: "1px solid #00000042",
//         // // borderBottom: "1px solid #00000042",

//         // borderTop: "none",
//         // color: "#333",
//         // //New customization
//         // fontWeight: 'normal !important',
//         // // lineHeight: "20px",


//         // borderLeft: "none",
//         // // borderRight: "none",
//         // // lineHeight: "20px",
//         // backgroundColor: "#fff",
//         // // borderBottom: "none",
//         // // borderRadius: 10
//         // boxShadow: 0,
//         // // height: '35px',


//         // // borderBottom: "1px solid black !important",


//         fontSize: 14,
//         fontWeight: 550,
//         // fontFamily: "Poppins",
//         fontSize: 14, color: "#383838",
//         // padding:"14px 18px !important",
//         // height:"70px"

//         height: "55px !important",
//         backgroundColor: '#FAFBFB,',
//         border: '0px 1px 1px 1px solid #E3E5E8'

//     }));




//     const StyledTableRow1 = styled(TableRow)(({ theme }) => ({


//         "&:last-child": {
//             borderRight: "none !important", // Remove border for the last column
//         },
//         "&:nth-of-type(even)": {
//             // backgroundColor: "#d7d7d7cf",
//             margin: 10,
//             maxHeight: 32,

//         },

//         // padding: "0xp 10px",
//         fontSize: 12,
//         margin: 10,
//         borderCollapse: "separate",
//         borderSpacing: "0px 4px",
//         // backgroundColor: '#e0e0e0'
//         // border: "3px solid #000",
//         borderRadius: 10,
//         borderBottom: 0,
//         // backgroundColor: Styles.BackgroundColor,



//         // "&:last-child td": {
//         //   borderBottom: "1px solid black", // Ensures only last row has bottom border
//         // },



//     }));














//     useEffect(() => {
//         getAllEntityList()
//         setSelectedEntity()


//     }, [])


//     useEffect(() => {

//         if (selectedEntity) {
//             getLabelConfigList()


//         }

//     }, [selectedEntity])



//     console.log(tableData, "tableDataaaaaa")




//     // useEffect(()=>{
//     //     setTableData(GenericFieldData?.data?.dataList)


//     // },[])






//     return (





//         <Grid container spacing={3} style={{ backgroundColor: " ", marginTop: 12 }} >
//             <Grid item xs={12} md={12} lg={12} style={{ backgroundColor: "", }} >
//                 {/* <Navigation topviewNav={topviewNav} /> */}
//                 {/* <TitleHeading title={isBoqDetails ? 'BOQ Detail List' : 'Tender Abstract Report'} /> */}


//                 <Box style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
//                     {/* 
//                     {isBoqDetails && <ArrowBack style={{ marginBottom: 3, cursor: "pointer" }} onClick={() => navigate('/tender-abstract-report')} />} */}


//                     <TitleHeading title={'Create Fields'}></TitleHeading>


//                     <GenericAutocomplete
//                         sx={{ width: "10vw" }}
//                         label="Entity Name"
//                         value={selectedEntity}
//                         onChange={handleEntityChange}
//                         options={allEntityData}
//                         // options={allSite}
//                         // value={allSite.find(site => site.id === investigationProcessData.siteId) || null}

//                         // onChange={(value) => {
//                         //     handleSiteSelection(value);
//                         // }}
//                         // isRequired={true}
//                         getOptionLabel={(option) => option?.entityName || ""}
//                     />


//                 </Box>


//                 <Box sx={{ marginTop: 3 }}>
//                     <Paper elevation={3}>
//                         <TableContainer style={{ boxShadow: "", border: "none" }}>
//                             <Table style={{ borderCollapse: "collapse" }}>
//                                 <TableHead >
//                                     <TableRow style={{  height: "",borderRadius:"10px" }}>
//                                         {headers.map((header, index) => (
//                                             <StyledTableCell1 align="center" key={index}  style={{ border: "none",  }}>
//                                                 {header}
//                                             </StyledTableCell1>
//                                         ))}
//                                     </TableRow>
//                                 </TableHead>
//                                 <TableBody>
//                                     <StyledTableRow >
//                                         {rowData.map((data, index) => (
//                                             <TableCell
//                                                 key={index}
//                                                 align="center"
//                                                 style={{           fontSize: 14,
//                                                     fontWeight: 550,
//                                                     // fontFamily: "Poppins",
//                                                     fontSize: 14, color: "#383838",
//                                                     // padding:"14px 18px !important",
//                                                     // height:"70px"

//                                                     height: "55px !important",
//                                                     backgroundColor: '#FAFBFB,',
//                                                     border: '0px 1px 1px 1px solid #E3E5E8' }}

//                                             >
//                                                 {data}
//                                             </TableCell>
//                                         ))}
//                                     </StyledTableRow>
//                                 </TableBody>
//                             </Table>
//                         </TableContainer>
//                     </Paper>

//                 </Box>



//                 {selectedEntity && <Box sx={{ marginTop: 5 }}>
//                     <Paper elevation={3} >
//                         <TableContainer style={{
//                             boxShadow: "", border: "none", borderRadius: "10px",
//                             // height: `${blankRowSize * 40}px`,
//                             backgroundColor: "",
//                         }}>
//                             <Table style={{ borderCollapse: "seperate" }}>
//                                 <TableHead sx={{ borderRadius: "10px" }}>
//                                     <TableRow style={{ border: "none" }}>
//                                         {tableHeaders.map((header, index) => (
//                                             <StyledTableCell key={index} align="center" style={{  }}>
//                                                 {header}
//                                             </StyledTableCell>
//                                         ))}
//                                     </TableRow>
//                                 </TableHead>
//                                 <TableBody>
//                                     {tableData ? tableData.map((row, rowIndex) => (
//                                         <StyledTableRow1 key={rowIndex}>
//                                             {tableHeaders.map((header, index) => (
//                                                 <StyledTableCell1 key={index} align="center">
//                                                     { header === "Mandatory" ? (
//                                                         <FormControlLabel
//                                                             control={<Switch checked={row?.required} />}
//                                                             label=""
//                                                         />
//                                                     ) : header === "File" ? (
//                                                         <FormControlLabel
//                                                             control={<Switch checked={row?.required} />}
//                                                             label=""
//                                                         />
//                                                     ) : header === "" ? (
//                                                         <Button onClick={() => handleEdit(row)} style={{ textTransform: "none", fontSize: '12px', color: "#2196f3" }}>
//                                                             <IconButton style={{ color: "#2e86c1" }}>
//                                                                 <EditIcon />
//                                                             </IconButton>
//                                                             Edit
//                                                         </Button>
//                                                     ) : header === "Status" ? (
//                                                         <IconButton style={{ textTransform: "none", fontSize: '12px', color: "#2ecc71 " }}>
//                                                             <CheckCircleIcon />
//                                                         </IconButton>
//                                                     ) : header === "Field Name" ? (
//                                                         <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
//                                                             {row?.fieldName?.toUpperCase() || "N/A"}
//                                                         </Typography>
//                                                     ) : header === "Field Type" ? (
//                                                         <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
//                                                             {row?.fieldType?.toUpperCase() || "N/A"}
//                                                         </Typography>
//                                                     ) : header === "Placeholder Text" ? (
//                                                         <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
//                                                             {row?.placeHolderValue ? row?.placeHolderValue.toUpperCase() : 'NA'}
//                                                         </Typography>
//                                                     ) : header === "Characters" ? (
//                                                         <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
//                                                             {row?.characters ? row?.characters.toUpperCase() : 'NA'}
//                                                         </Typography>
//                                                     ) : (
//                                                         <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
//                                                             {row[header.toLowerCase()]?.toUpperCase() || "N/A"}
//                                                         </Typography>
//                                                     )}
//                                                 </StyledTableCell1>
//                                             ))}
//                                         </StyledTableRow1>
//                                     )) : (
//                                         <StyledTableRow1>
//                                             <StyledTableCell1 colSpan={tableHeaders.length} align="center">
//                                                 No data 
//                                             </StyledTableCell1>
//                                         </StyledTableRow1>
//                                     )}
//                                 </TableBody>


//                             </Table>
//                         </TableContainer>
//                     </Paper>

//                 </Box>}


//             </Grid>
//         </Grid>

//     );
// };

// export default GenericField;




import React, { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box, Grid, Button, FormControlLabel, Switch, IconButton, Typography, TextField, Autocomplete } from "@mui/material";
import TitleHeading from "../common_components/heading/TitleHeading";
import { Styles } from "../constant/GenericStyles";
import styled from "styled-components";
import GenericTextfield from "../common_components/input_fields/GenericTextfield";
import GenericAutocomplete from "../common_components/input_fields/GenericAutocomplete";
import { Add, AddCircle, ConstructionOutlined } from "@mui/icons-material";
import GenericFieldData from "./GenericFieldData";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EditIcon from '@mui/icons-material/Edit';
import { LabelConfigurationAction } from "../actions/LabelConfigurationAction";
import { setSnackBarData } from "../redux/SnackBarSlice";
import { useDispatch } from "react-redux";
import HeaderName from "../headerName/HeaderName";
import { useNavigate } from "react-router-dom";

const GenericField = () => {

    const dispatch = useDispatch()

    const [tableData, setTableData] = useState([])
    const [allEntityData, setAllEntityData] = useState([])
    const [selectedEntity, setSelectedEntity] = useState('')

    const [selectedForm, setSelectedForm] = useState('')
    const [formData, setFormData] = useState({
        fieldName: '',
        fieldType: '',
        placeholderText: '',
        characters: '',
        options: [],
        rawOptions: '',
        primary: false,
        mandatory: false,

    });


    const [selectedRow, setSelectedRow] = useState("")


    const [fieldType, setFieldType] = useState(['text', 'dropdown', 'file'])
    const [selectedFieldType, setSelectedFieldType] = useState('')


    const [createdFieldTypes, setCreatedFieldTypes] = useState([]);


    const [show, setShow] = useState(false)




    const [selectedType, setSelectedType] = useState('');

    const [loading, setLoading] = useState(false)
    const [uploadInProgress, setUploadInProgress] = useState(false); // Flag to manage upload state


    const [formName, setFormName] = useState("")







    const headers = ["Field Type", "Field Name", "Placeholder Text", "Characters", "Options", "Mandatory", ""];

    const tableHeaders = ["Status", "Field Name", "Field Type", "Placeholder Text", "Characters", "Mandatory", ""];


    const availableFieldTypes = fieldType.filter(type => !createdFieldTypes.includes(type));

    const storedTenderDetails = JSON.parse(localStorage.getItem('tenderDetails'));
    const selectedTenderStatus = storedTenderDetails?.status?.name

    const navigate = useNavigate()

    // const headers = ["Field Name", "Field Type", "Placeholder Text", "Characters", "Options",  "Mandatory","File", ""];

    // const tableHeaders = ["Status", "Field Name", "Field Type", "Placeholder Text", "Characters","Mandatory","File", ""];

    // const rowData = ["Data 1", "Data 2", "Data 3", "Data 4", "Data 5", "Data 6", "Data 7"];

    const handleTypeChange = (value) => {
        console.log('Selected Value:', value); // Debugging line to check if value is correct
        setSelectedType(value); // Update state with the selected value
    };


    const handleEntityChange = (value) => {
        setSelectedEntity(value)
        setFormData({
            fieldName: '',
            fieldType: '',
            placeholderText: '',
            characters: '',
            options: '',
            // primary: false,
            mandatory: false,

        });
    };



    const handleFormChange = (value) => {
        setSelectedForm(value)
        setFormData({
            fieldName: '',
            fieldType: '',
            placeholderText: '',
            characters: '',
            options: '',
            // primary: false,
            mandatory: false,

        });
    };


    const handleChange = (value) => {
        setFormName(value);
    };






















    const handleFieldNameChange = (e) => {
        setFormData((prevData) => ({
            ...prevData,
            fieldName: e.target.value,
        }));
    };

    const handleFieldTypeChange = (value) => {

        setFormData((prevData) => ({
            ...prevData,
            fieldType: value,
        }));
    };

    const handlePlaceholderTextChange = (e) => {
        setFormData((prevData) => ({
            ...prevData,
            placeholderText: e.target.value,
        }));
    };

    const handleCharactersChange = (value) => {
        setFormData((prevData) => ({
            ...prevData,
            characters: value,
        }));
    };

    // const handleOptionsChange = (event) => {
    //     const value = event.target.value;
    //     // Split the value by commas and remove leading/trailing spaces from each option
    //     const optionsArray = value.split(',').map(item => item.trim()).filter(item => item !== "");
    //     setFormData((prevData) => ({
    //         ...prevData,
    //         options: optionsArray, // Save the array in the formData
    //     }));
    // };


    const handleOptionsChange = (event) => {
        const value = event.target.value;
        console.log(value, "ddddddddddddddddddd")

        setFormData((prevData) => ({


            ...prevData,
            rawOptions: value,
            options: value.split(',').map(item => item.trim()).filter(item => item !== ""), // Process into an array
        }));
    };











    const handlePrimaryChange = (e) => {
        setFormData((prevData) => ({
            ...prevData,
            primary: e.target.checked,
        }));
    };

    const handleMandatoryChange = (e) => {
        setFormData((prevData) => ({
            ...prevData,
            mandatory: e.target.checked,
        }));
    };



    const handleFileChange = (e) => {
        setFormData((prevData) => ({
            ...prevData,
            file: e.target.checked,
        }));
    };


    // const updatePayload = () => {
    //     const payload = {

    //         fieldName: formData.fieldName,
    //         fieldType: formData.fieldType,
    //         placeholderText: formData.placeholderText,
    //         characters: formData.characters,
    //         primary: formData.primary,
    //         mandatory: formData.mandatory,
    //     };


    //     return payload;
    // };







    // const addUpdateLabelConfig = async () => {
    //     const payload = updatePayload();
    //             console.log(payload,"updatepayload")


    //     try {
    //         setLoading(true);
    //         const res = await LabelConfigurationAction.addUpdateLabelConfig(payload);

    //         if (res?.status === 200) {
    //             dispatch(
    //                 setSnackBarData({
    //                     open: true,
    //                     msg: res?.message,
    //                     severity: "success",
    //                 })
    //             );
    //         } else {
    //             dispatch(
    //                 setSnackBarData({
    //                     open: true,
    //                     msg: res?.response?.data?.message,
    //                     severity: "error",
    //                 })
    //             );
    //         }
    //     } catch (error) {
    //         console.error("Upload failed", error);
    //         dispatch(
    //             setSnackBarData({
    //                 open: true,
    //                 msg: `Upload failed: ${error.message}`,
    //                 severity: 'error',
    //             })
    //         );
    //     } finally {
    //         setLoading(false);
    //     }
    // };



    const addUpdateLabelConfigTemp = async () => {
        if (!formData.fieldName.trim() && formData.fieldType !== "File") {
            dispatch(setSnackBarData({
                open: true,
                msg: "Field Name cannot be empty",
                severity: "error",
            }));
            return;
        }

        if (!formData.fieldType) {
            dispatch(setSnackBarData({
                open: true,
                msg: "Choose field type",
                severity: "error",
            }));
            return;
        }

        if (!formData.placeholderText.trim() && formData.fieldType !== "File") {
            dispatch(setSnackBarData({
                open: true,
                msg: "Placeholder cannot be empty",
                severity: "error",
            }));
            return;
        }

        if (formData.fieldType === "text" && !formData.characters.trim()) {
            dispatch(setSnackBarData({
                open: true,
                msg: "Enter Characters",
                severity: "error",
            }));
            return;
        }

        if (formData.fieldType === "dropdown" && formData.options.length === 0) {
            dispatch(setSnackBarData({
                open: true,
                msg: "Enter Options",
                severity: "error",
            }));
            return;
        }

        const newRow = {
            ...formData,
            fieldName: formData.fieldType === "File" ? "Upload File" : formData.fieldName,
            options: formData.rawOptions
                ? formData.rawOptions.split(',').map(opt => opt.trim())
                : [],
            required: formData.mandatory,
            placeholderText: formData?.placeholderText
        };

        if (editIndex !== null) {
            // Update existing row
            const updatedTableData = [...tableData];
            updatedTableData[editIndex] = newRow;
            setTableData(updatedTableData);
            setEditIndex(null); // Reset
        } else {
            // Add new row
            setTableData([...tableData, newRow]);
        }

        // Reset form
        setFormData({
            fieldName: '',
            fieldType: '',
            placeholderText: '',
            characters: '',
            options: [],
            rawOptions: '',
            mandatory: false,
        });
    };














console.log(tableData,"harshitatabledata")



    const addUpdateLabelConfig = async () => {


        // if (formData.fieldType === "File") {
        //     setCreatedFieldTypes(prev => [...prev, "File"]);
        // }




        // if (!formData.fieldName.trim() && !formData.fieldType === "File") {
        //     dispatch(setSnackBarData({
        //         open: true,
        //         msg: "Field Name cannot be empty",
        //         severity: "error",
        //     }));
        //     setLoading(false); // Stop loading
        //     setUploadInProgress(false); // Ensure button is enabled
        //     return;
        // }


        // if (!formData.fieldType) {
        //     dispatch(setSnackBarData({
        //         open: true,
        //         msg: "Choose field type",
        //         severity: "error",
        //     }));
        //     setLoading(false); // Stop loading
        //     setUploadInProgress(false); // Ensure button is enabled
        //     return;
        // }



        // if (!formData.placeholderText.trim() && !formData.fieldType === "file") {
        //     dispatch(setSnackBarData({
        //         open: true,
        //         msg: "Placeholder cannot be empty",
        //         severity: "error",
        //     }));
        //     setLoading(false); // Stop loading
        //     setUploadInProgress(false); // Ensure button is enabled
        //     return;
        // }



        // if (formData.fieldType === "text" && !formData.characters.trim()) {
        //     dispatch(setSnackBarData({
        //         open: true,
        //         msg: "Enter Characters",
        //         severity: "error",
        //     }));
        //     setLoading(false); // Stop loading
        //     setUploadInProgress(false); // Ensure button is enabled
        //     return;
        // }


        if (formData.fieldType === "dropdown" && formData.options.length === 0) {
            dispatch(setSnackBarData({
                open: true,
                msg: "Enter Options",
                severity: "error",
            }));
            setLoading(false); // Stop loading
            setUploadInProgress(false); // Ensure button is enabled
            return;
        }









        console.log(formData, "formDataHarshita")




        // const payload = {
        //     tenderId: localStorage.getItem("selectedTenderId"), // Replace with actual tenderId if dynamic
        //     formDataConfigList: [
        //         {
        //             id: selectedEntity?.id ? selectedEntity?.id : null, // Use the selected entity's ID if available
        //             entityName: selectedEntity?.entityName || "Default Entity", // Fallback for safety
        //             fieldDtoRequest: [
        //                 {
        //                     id: selectedRow?.id,
        //                     fieldName: formData.fieldType === "file" ? "Upload File" : formData.fieldName,
        //                     fieldType: formData.fieldType,
        //                     isRequired: formData.mandatory,
        //                     placeHolderValue: formData.placeholderText,
        //                     characters: formData.fieldType === "text" ? formData.characters : "",
        //                     options: formData.fieldType === "dropdown" ? formData.options : null,
        //                     order: 1,
        //                 },

        //             ],
        //         },
        //     ],
        // };


        const payload = {
            "formName": formName,
            "isActive": true,
            "fields": tableData,

        };

        console.log(payload, "Generated Payload");

        try {
            setLoading(true);
            const res = await LabelConfigurationAction.addUpdateLabelConfig(payload);



            if (res?.status === 200) {
                setShow(false)
                setFormName('')
                getLabelConfigList(selectedEntity?.id)
                setFormData({
                    fieldName: '',
                    fieldType: '',
                    placeholderText: '',
                    characters: '',
                    options: '',
                    // primary: false,
                    mandatory: false,
                });
                setSelectedRow("")
                navigate('/form-list')

                // setSelectedEntity('')

                dispatch(
                    setSnackBarData({
                        open: true,
                        msg: res?.message,
                        severity: "success",
                    })
                );
            } else {
                dispatch(
                    setSnackBarData({
                        open: true,
                        msg: res?.message,
                        severity: "error",
                    })
                );
            }
        } catch (error) {
            console.error("Upload failed", error);
            dispatch(
                setSnackBarData({
                    open: true,
                    msg: `Upload failed: ${error.message}`,
                    severity: "error",
                })
            );
        } finally {
            setLoading(false);
        }
    };






    let rowData = [



        <Autocomplete



            // disabled={!selectedEntity}
            options={fieldType}
            value={formData.fieldType}
            onChange={(event, newValue) => handleFieldTypeChange(newValue)}
            renderInput={(params) => (
                <TextField
                    {...params}
                    InputProps={{
                        ...params.InputProps,
                        style: {
                            padding: "2px 40px 5px 10px",

                            fontSize: '14px',

                            height: "39px", borderRadius: "7px", width: ""
                        },
                        inputProps: {
                            ...params.inputProps,
                            style: {
                                color: 'black', // Set text color
                                '&::placeholder': {
                                    // color: 'black', 
                                    // opacity: 1,
                                    fontWeight: "bolder"
                                },
                            },
                        },
                    }}
                    InputLabelProps={{
                        // shrink: fieldType === "expensecategoryname" ||fieldType === "expensetype" ? false : true,
                        shrink: fieldType === "type" ? false : true,
                        style: {
                            // fontSize: "16px",
                            fontWeight: "bold",
                            color: "black",
                            paddingRight: 50
                        }
                        // style: {fontSize:'12px'},
                    }}
                    // label={(
                    //     <React.Fragment>
                    //         {label ? label : ""}
                    //         {isRequired && <RequiredIndicator>*</RequiredIndicator>}


                    //     </React.Fragment>
                    // )}
                    // label={label}
                    placeholder={"Type"}

                />
            )}
        />,

        <TextField
            // disabled={!selectedEntity || (formData.fieldType === "file") || !formData.fieldType}

            disabled={!formData.fieldType}

            placeholder="Name"
            value={formData.fieldName}
            onChange={handleFieldNameChange}


            inputProps={{
                style: { padding: "5px 10px 5px 10px", fontSize: Styles.FontSize, borderWidth: '5px', height: "30px", maxHeight: "15vh" },

            }} />,


        <TextField
            // disabled={!selectedEntity || formData.fieldType === "file"}


            // disabled={formData.fieldType === "file"}

            placeholder="Text"
            value={formData.placeholderText}
            onChange={handlePlaceholderTextChange}


            inputProps={{
                style: { padding: "5px 10px 5px 10px", fontSize: Styles.FontSize, borderWidth: '5px', height: "30px", maxHeight: "15vh" },

            }} />,

        <TextField
            // disabled={formData.fieldType === "dropdown" || formData.fieldType === "file" || !selectedEntity}

            disabled={formData.fieldType === "dropdown" || formData.fieldType === "file"}

            placeholder="20"
            value={formData.characters}
            onChange={(e) => {
                const value = e.target.value;
                const sanitizedValue = value.replace(/[^0-9]/g, '');
                if (sanitizedValue.length <= 3) {
                    handleCharactersChange(sanitizedValue);
                }
            }}
            style={{ backgroundColor: "" }}
            inputProps={{
                maxLength: 255, // just for safety, restricts typing further in some browsers
                style: {
                    padding: "5px 10px",
                    fontSize: Styles.FontSize,
                    borderWidth: '5px',
                    height: "30px",
                    maxHeight: "15vh",
                    width: "100px"
                },
            }}
        />
        ,



        // <TextField
        //     disabled={formData.fieldType === "text"}

        //     placeholder="20"
        //     value={formData.options}
        //     onChange={handleOptionsChange}
        //     style={{ backgroundColor: "", }}


        //     inputProps={{
        //         style: { padding: "5px 10px 5px 10px", fontSize: Styles.FontSize, borderWidth: '5px', height: "30px", maxHeight: "15vh", width: "100px" },

        //     }} />,
        // <TextField
        //     disabled={formData.fieldType === "text"}
        //     placeholder="Enter options separated by commas"
        //     value={formData.options || ""} // Ensure it's a string
        //     onChange={handleOptionsChange}
        //     style={{ backgroundColor: "" }}
        //     inputProps={{
        //         style: { padding: "5px 10px 5px 10px", fontSize: Styles.FontSize, borderWidth: '5px', height: "30px", maxHeight: "15vh", width: "100px" },
        //     }}
        // />,



        <TextField
            // disabled={formData.fieldType === "text" || formData.fieldType === "file" || !selectedEntity}

            disabled={formData.fieldType === "text" || formData.fieldType === "file"}

            placeholder="Enter options"
            value={formData.rawOptions || ""} // Use rawOptions for controlled input
            onChange={handleOptionsChange}
            style={{ backgroundColor: "" }}
            inputProps={{
                style: {
                    padding: "5px 10px 5px 10px",
                    fontSize: Styles.FontSize,
                    borderWidth: '5px',
                    height: "30px",
                    maxHeight: "15vh",
                    width: "100px"
                },
            }}
        />,







        // <FormControlLabel
        //     control={<Switch checked={formData.primary} onChange={handlePrimaryChange} sx={{ m: 1 }} defaultChecked />}
        //     label=""
        // />,

        <FormControlLabel
            control={<Switch checked={formData.mandatory} onChange={handleMandatoryChange} sx={{ m: 1 }} defaultChecked />}
            label=""
        />
        ,


        // <FormControlLabel
        //     control={<Switch checked={formData.file} onChange={handleFileChange} sx={{ m: 1 }} defaultChecked />}
        //     label=""
        // />,


        <Button onClick={addUpdateLabelConfigTemp} style={{ textTransform: "none", fontSize: '1rem', color: "#2196f3" }}><IconButton style={{ color: "#2e86c1" }}><AddCircle /></IconButton>{selectedRow ? "Update" : "Add"}</Button>
    ];




    const getAllEntityList = async () => {
        const res = await LabelConfigurationAction.getAllEntityList();
        if (res) {
            setAllEntityData(res?.data);
            // console.log(res)
        }
    };




    const getLabelConfigList = async () => {

        const res = await LabelConfigurationAction.getLabelConfigList(selectedEntity?.id);
        if (res) {
            setTableData(res?.data?.[0]?.fieldDtoResponse);
            // console.log(res)
        }
    };
    const [editIndex, setEditIndex] = useState(null);



    const handleEdit = (row, index) => {

        console.log(row, "row inside handleedit")
        setSelectedRow(row)
        setEditIndex(index); 

        const optionsString = row?.options?.join(", ") || '';

        setFormData({


            fieldName: row?.fieldName || '',
            fieldType: row?.fieldType || '',
            placeholderText: row?.placeholderText || '',
            characters: row?.characters || '',
            rawOptions: optionsString,
            options: row?.options || '',
            // primary: row?.required || false,
            mandatory: row?.required || false,
        });
    };








    // //table styling


    // const StyledTableCell1 = styled(TableCell)(({ theme }) => ({



    //     height: "30px !important",
    //     // padding: "0px !important",  


    //     padding: "0px 55px 0px 20px !important",
    //     fontSize: "12px !important",
    //     // height: '35px',
    //     // padding:5
    //     // border: "1px solid #00000042",
    //     // padding: "0px 55px 0px 20px",
    //     borderLeft: "none",
    //     borderRight: "1px solid #00000042",
    //     // borderBottom: "1px solid #00000042",

    //     borderTop: "none",
    //     color: "#333",
    //     //New customization
    //     fontWeight: 'normal !important',
    //     // lineHeight: "20px",


    //     borderLeft: "none",
    //     // borderRight: "none",
    //     // lineHeight: "20px",
    //     backgroundColor: "#fff",
    //     // borderBottom: "none",
    //     // borderRadius: 10
    //     boxShadow: 0,
    //     // height: '35px',


    //     // borderBottom: "1px solid black !important",

    // }));




    // const StyledTableRow1 = styled(TableRow)(({ theme }) => ({


    //     "&:last-child": {
    //         borderRight: "none !important", // Remove border for the last column
    //     },
    //     "&:nth-of-type(even)": {
    //         // backgroundColor: "#d7d7d7cf",
    //         margin: 10,
    //         maxHeight: 32,

    //     },

    //     // padding: "0xp 10px",
    //     fontSize: 12,
    //     margin: 10,
    //     borderCollapse: "separate",
    //     borderSpacing: "0px 4px",
    //     // backgroundColor: '#e0e0e0'
    //     // border: "3px solid #000",
    //     borderRadius: 10,
    //     borderBottom: 0,
    //     backgroundColor: Styles.BackgroundColor,



    //     // "&:last-child td": {
    //     //   borderBottom: "1px solid black", // Ensures only last row has bottom border
    //     // },



    // }));



    //table styling


    const TableHeaderColor = {
        // backgroundColor: HeaderColor,
        // color: "black",
        fontSize: "14px",
        fontWeight: 500,
        fontFamily: "Inter"
        // fontWeight: 'bold',
        // textAlign: "left",
        // borderColor: HeaderColor
    };




    const StyledTableRow = styled(TableRow)(({ theme }) => ({


        // '&:nth-of-type(odd)': {
        //     backgroundColor: "white",
        // },
        // // hide last border
        // '&:last-child td, &:last-child th': {
        //     border: 0,
        // },


        "&:last-child": {
            borderRight: "none !important", // Remove border for the last column
        },
        "&:nth-of-type(even)": {
            // backgroundColor: "#d7d7d7cf",
            margin: 10,
            maxHeight: 32,

        },

        // padding: "0xp 10px",
        fontSize: 12,
        margin: 10,
        borderCollapse: "separate",
        borderSpacing: "0px 4px",
        // backgroundColor: '#e0e0e0'
        // border: "3px solid #000",
        borderRadius: 10,
        borderBottom: 0,
        border: "0px, 1px, 1px, 1px solid #E3E5E8",
        // borderWidth: "0px, 1px, 1px, 1px",




        //   backgroundColor: Styles.BackgroundColor,








    }));


    const StyledTableCell = styled(TableCell)(({ theme }) => ({
        // backgroundColor: '#F4F4F6',
        // color: '#737373',
        backgroundColor:"#0059B3",
        color:"#fff",
        fontFamily: "Inter !important",
        // fontFamily: "poppins",
        // padding:"14px 18px !important",
        // padding: "0px 55px 0px 20px !important",
        height: "45px !important",


        // height:"70px",

        // borderBottom: "20px solid white",

        fontWeight: 500,
        // fontSize: "1rem"
        fontSize: '12px'



    }));






















    const StyledTableCell1 = styled(TableCell)(({ theme }) => ({



        // height: "30px !important",
        // // padding: "0px !important",  


        // padding: "0px 55px 0px 20px !important",
        // fontSize: "12px !important",
        // // height: '35px',
        // // padding:5
        // // border: "1px solid #00000042",
        // // padding: "0px 55px 0px 20px",
        // borderLeft: "none",
        // borderRight: "1px solid #00000042",
        // // borderBottom: "1px solid #00000042",

        // borderTop: "none",
        // color: "#333",
        // //New customization
        // fontWeight: 'normal !important',
        // // lineHeight: "20px",


        // borderLeft: "none",
        // // borderRight: "none",
        // // lineHeight: "20px",
        // backgroundColor: "#fff",
        // // borderBottom: "none",
        // // borderRadius: 10
        // boxShadow: 0,
        // // height: '35px',


        // // borderBottom: "1px solid black !important",


        fontSize: 14,
        fontWeight: 550,
        // fontFamily: "Poppins",
        fontSize: 14, color: "#383838",
        // padding:"14px 18px !important",
        // height:"70px"

        height: "55px !important",
        backgroundColor: '#FAFBFB,',
        border: '0px 1px 1px 1px solid #E3E5E8'

    }));




    const StyledTableRow1 = styled(TableRow)(({ theme }) => ({


        "&:last-child": {
            borderRight: "none !important", // Remove border for the last column
        },
        "&:nth-of-type(even)": {
            // backgroundColor: "#d7d7d7cf",
            margin: 10,
            maxHeight: 32,

        },

        // padding: "0xp 10px",
        fontSize: 12,
        margin: 10,
        borderCollapse: "separate",
        borderSpacing: "0px 4px",
        // backgroundColor: '#e0e0e0'
        // border: "3px solid #000",
        borderRadius: 10,
        borderBottom: 0,
        // backgroundColor: Styles.BackgroundColor,



        // "&:last-child td": {
        //   borderBottom: "1px solid black", // Ensures only last row has bottom border
        // },



    }));





    useEffect(() => {
        getAllEntityList()
        setSelectedEntity()
        setSelectedForm()


    }, [])


    useEffect(() => {

        if (selectedEntity) {
            getLabelConfigList()


        }

    }, [selectedEntity])



    console.log(tableData, "tableDataaaaaa")




    // useEffect(()=>{
    //     setTableData(GenericFieldData?.data?.dataList)


    // },[])

    useEffect(()=>{
        setShow(false)
        setTableData([])

    },[formName])






    return (





        <Grid container spacing={3} style={{ backgroundColor: " ", marginTop: 35 }} >
            <Grid item xs={12} md={12} lg={12} style={{ backgroundColor: "", }} >
                {/* <Navigation topviewNav={topviewNav} /> */}
                {/* <TitleHeading title={isBoqDetails ? 'BOQ Detail List' : 'Tender Abstract Report'} /> */}


                <Box style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", backgroundColor: "" }}>




                    <TitleHeading title={'Investigation Data Form'}></TitleHeading>

                    {/* <HeaderName /> */}




                    <Box sx={{ display: "flex", flexDirection: "row", justifyContent: "", backgroundColor: "", gap: 10 }}>

                        <Box sx={{ display: "flex", flexDircetion: "row" }}>
                            <GenericTextfield
                                styles={{ width: "10vw", height: "", }}
                                fieldName="Enter Form Name"
                                onChangeHandle={(value) => setFormName(value)}

                                value={formName}



                            />
                            <IconButton variant="contained" sx={{ marginTop: 3,color:"green" }} onClick={() => setShow(true)} disabled={!formName}>
                                <AddCircle />
                            </IconButton>

                        </Box>








                        {/* <GenericAutocomplete
                        sx={{ width: "10vw" }}
                        label="Entity Name"
                        value={selectedEntity}
                        onChange={handleEntityChange}
                        options={allEntityData}
                        // options={allSite}
                        // value={allSite.find(site => site.id === investigationProcessData.siteId) || null}

                        // onChange={(value) => {
                        //     handleSiteSelection(value);
                        // }}
                        // isRequired={true}
                        getOptionLabel={(option) => option?.entityName || ""}
                    /> */}


                    </Box>


                </Box>





                {show &&
                    <Box sx={{ marginTop: 3 }}>
                        <Box sx={{
                            border: "1px solid #E8E8E8",
                            // height: "28vh",
                            borderRadius: "10px",
                            // padding: 2,
                            // width: "20vw",
                            // marginTop: 3,
                            backgroundColor: "#fff"
                        }}>
                            <TableContainer style={{ boxShadow: "", border: "none" }}>
                                <Table style={{ borderCollapse: "collapse" }}>
                                    <TableHead >
                                        <TableRow style={{ 
                                            // backgroundColor: "#F4F4F6",
                                            backgroundColor:"#0059B3", height: "", borderRadius: "10px", color: "#fff", fontFamily: "Inter !important" }}>
                                            {headers.map((header, index) => (
                                                <StyledTableCell1 align="center" key={index} style={{ border: "none", color:"#fff"}}>
                                                    {header}
                                                </StyledTableCell1>
                                            ))}
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        <TableRow >
                                            {rowData.map((data, index) => (
                                                <TableCell
                                                    key={index}
                                                    align="center"
                                                    style={{ width: "", fontSize: "12px" }}

                                                >
                                                    {data}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Box>

                    </Box>


                }



                {/* 
                {selectedEntity && <Box sx={{ marginTop: 5 }}>
                    <Paper elevation={3} >
                        <TableContainer style={{
                            boxShadow: "", border: "none", borderRadius: "10px",
                            // height: `${blankRowSize * 40}px`,
                            backgroundColor: "",
                        }}>
                            <Table style={{ borderCollapse: "seperate" }}>
                                <TableHead sx={{ borderRadius: "10px" }}>
                                    <StyledTableRow1 style={{ border: "none", }}>
                                        {tableHeaders.map((header, index) => (
                                            <StyledTableCell1 key={index} align="center" style={{ border: "none", backgroundColor: "#F4F4F6", color: "white" }}>
                                                {header}
                                            </StyledTableCell1>
                                        ))}
                                    </StyledTableRow1>
                                </TableHead>
                                <TableBody>
                                    {tableData ? tableData.map((row, rowIndex) => (
                                        <StyledTableRow1  key={rowIndex}>
                                            {tableHeaders.map((header, index) => (
                                                <StyledTableCell1 key={index} align="center">
                                                    { header === "Mandatory" ? (
                                                        <FormControlLabel
                                                            control={<Switch checked={row?.required} />}
                                                            label=""
                                                        />
                                                    ) : header === "File" ? (
                                                        <FormControlLabel
                                                            control={<Switch checked={row?.required} />}
                                                            label=""
                                                        />
                                                    ) : header === "" ? (
                                                        <Button onClick={() => handleEdit(row)} style={{ textTransform: "none", fontSize: '12px', color: "#2196f3" }}>
                                                            <IconButton style={{ color: "#2e86c1" }}>
                                                                <EditIcon />
                                                            </IconButton>
                                                            Edit
                                                        </Button>
                                                    ) : header === "Status" ? (
                                                        <IconButton style={{ textTransform: "none", fontSize: '12px', color: "#2ecc71 " }}>
                                                            <CheckCircleIcon />
                                                        </IconButton>
                                                    ) : header === "Field Name" ? (
                                                        <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
                                                            {row?.fieldName?.toUpperCase() || "N/A"}
                                                        </Typography>
                                                    ) : header === "Field Type" ? (
                                                        <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
                                                            {row?.fieldType?.toUpperCase() || "N/A"}
                                                        </Typography>
                                                    ) : header === "Placeholder Text" ? (
                                                        <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
                                                            {row?.placeHolderValue ? row?.placeHolderValue.toUpperCase() : 'NA'}
                                                        </Typography>
                                                    ) : header === "Characters" ? (
                                                        <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
                                                            {row?.characters ? row?.characters.toUpperCase() : 'NA'}
                                                        </Typography>
                                                    ) : (
                                                        <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
                                                            {row[header.toLowerCase()]?.toUpperCase() || "N/A"}
                                                        </Typography>
                                                    )}
                                                </StyledTableCell1>
                                            ))}
                                        </StyledTableRow1>
                                    )) : (
                                        <StyledTableRow1>
                                            <StyledTableCell1 colSpan={tableHeaders.length} align="center">
                                                No data 
                                            </StyledTableCell1>
                                        </StyledTableRow1>
                                    )}
                                </TableBody>


                            </Table>
                        </TableContainer>
                    </Paper>

                </Box>} */}


                {/* {selectedEntity && */}

                {tableData?.length > 0 && show &&

                    (
                        <Box sx={{ marginTop: 5 }}>
                            <Box sx={{
                                border: "1px solid #E8E8E8", // Correct way to set the border
                                // height: "28vh",
                                borderRadius: "10px",
                                // padding: 2,
                                // width: "20vw",
                                // marginTop: 3,
                                backgroundColor: "#fff"
                            }} >
                                <TableContainer style={{
                                    boxShadow: "", border: "none", borderRadius: "10px",
                                    // height: `${blankRowSize * 40}px`,
                                    backgroundColor: "",
                                }}>
                                    <Table style={{ borderCollapse: "seperate" }}>
                                        <TableHead sx={{ borderRadius: "10px" }}>
                                            <TableRow style={{ border: "none" }}>
                                                {tableHeaders.map((header, index) => (
                                                    <StyledTableCell key={index} align="center" style={{}}>
                                                        {header}
                                                    </StyledTableCell>
                                                ))}
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {tableData ? tableData.map((row, rowIndex) => (
                                                <StyledTableRow1 key={rowIndex}>
                                                    {tableHeaders.map((header, index) => (
                                                        <StyledTableCell1 key={index} align="center">
                                                            {header === "Mandatory" ? (
                                                                <FormControlLabel
                                                                    control={<Switch checked={row?.required} />}
                                                                    label=""
                                                                />
                                                            ) : header === "File" ? (
                                                                <FormControlLabel
                                                                    control={<Switch checked={row?.required} />}
                                                                    label=""
                                                                />
                                                            ) : header === "" ? (
                                                                <Button onClick={() => handleEdit(row, rowIndex)} style={{ textTransform: "none", fontSize: '12px', color: "#2196f3" }}>
                                                                    <IconButton style={{ color: "#2e86c1" }}>
                                                                        <EditIcon />
                                                                    </IconButton>
                                                                    Edit
                                                                </Button>
                                                            ) : header === "Status" ? (
                                                                <IconButton style={{ textTransform: "none", fontSize: '12px', color: "#2ecc71 " }}>
                                                                    <CheckCircleIcon />
                                                                </IconButton>
                                                            ) : header === "Field Name" ? (
                                                                <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
                                                                    {row?.fieldName?.toUpperCase() || "N/A"}
                                                                </Typography>
                                                            ) : header === "Field Type" ? (
                                                                <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
                                                                    {row?.fieldType?.toUpperCase() || "N/A"}
                                                                </Typography>
                                                            ) : header === "Placeholder Text" ? (
                                                                <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
                                                                    {row?.placeholderText ? row?.placeholderText.toUpperCase() : 'NA'}
                                                                </Typography>
                                                            ) : header === "Characters" ? (
                                                                <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
                                                                    {row?.characters ? row?.characters.toUpperCase() : 'NA'}
                                                                </Typography>
                                                            ) : (
                                                                <Typography style={{ textTransform: "uppercase", fontSize: '12px', color: "#aab7b8" }}>
                                                                    {row[header.toLowerCase()]?.toUpperCase() || "N/A"}
                                                                </Typography>
                                                            )}
                                                        </StyledTableCell1>
                                                    ))}
                                                </StyledTableRow1>
                                            )) : (
                                                <StyledTableRow1>
                                                    <StyledTableCell1 colSpan={tableHeaders.length} align="center">
                                                        No data
                                                    </StyledTableCell1>
                                                </StyledTableRow1>
                                            )}
                                        </TableBody>


                                    </Table>
                                </TableContainer>
                            </Box>

                        </Box>


                    )

                }


                {/* // } */}

                {show && 
                    <Box
                    sx={{
                        position: "fixed",
                        bottom: 50,
                        right: 0,
                        width: "100%",
                        backgroundColor: "#fff", // or your page bg
                        display: "flex",
                        justifyContent: "flex-end",
                        padding: "10px 20px",
                        zIndex: 1000,
                    }}
                >


                    <Button
                        sx={{

                            // mr: 2, paddingLeft: 3, ml: 1, paddingRight: 3, 
                            padding: '8px 8px 8px 8px', ml: 1,
                            backgroundColor: "#0059B3",
                            '&:hover': {
                                backgroundColor: "#0059B3", // same color on hover
                              },



                            textTransform: "none", borderRadius: '8px', height: '42px', width: '116px'
                        }}
                        type="button"
                        variant="outlined"
                        onClick={addUpdateLabelConfig}
                    >


                        <Typography sx={{
                            fontSize: "12px", fontWeight: 500,
                            fontFamily: "inter", color: "white"
                        }}> {'Save'}</Typography>


                    </Button>
                </Box>
                
                
                
                }
            




            </Grid>
        </Grid>

    );
};

export default GenericField;

