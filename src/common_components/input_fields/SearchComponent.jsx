import {
    FormControl,
    IconButton,
    InputAdornment,
    TextField,
} from "@mui/material";
import Search from "@mui/icons-material/Search";
import SearchIcon from "@mui/icons-material/Search";
import React, { useEffect, useState } from "react";
import ClearIcon from "@mui/icons-material/Clear";
import { Styles } from "../../constant/GenericStyles";

export const SearchComponent = (props) => {
    const { searchName, setSearchName, placeholder, isDashboard } = props;
    const [search, setSearch] = useState();

    console.log(searchName, "searchNameeeeee")

    useEffect(() => {
        setSearch(searchName);
    }, [searchName]);



    useEffect(() => {
        if (search === "") {
            setSearchName("");
        }
    }, [search]);


    return (
        // <FormControl  >

        // <TextField
        //   id="serachInputBox"
        //   // type="search"
        //   label={placeholder}
        //   style={{ width: isDashboard ? "320px" : "fit-content", }}
        //   // fullWidth
        //   // placeholder='-'
        //   // size="small"
        //   // style={{ height: "", width: "10vw", }}
        //   // style={{ height: "", width: "11vw", }}
        //   sx={{
        //     '& .MuiOutlinedInput-root': {
        //       borderRadius: '10px', // Adjust border radius as needed
        //     },

        //   }}
        //   value={search}
        //   onChange={(e) => {
        //     setSearch(e.target.value);
        //   }}
        //   onKeyDown={(e) => {
        //     const { key } = e;
        //     if (key === "Enter") {
        //       e.preventDefault();
        //       setSearchName(search);
        //     }
        //   }}
        //   InputLabelProps={{
        //     // shrink: true,
        //     style: {
        //       // fontSize: "16px",
        //       // fontWeight: "bold",
        //       color: "black"
        //     }


        //   }}
        //   inputProps={{
        //     style: {
        //       padding: "5px 10px 5px 10px",
        //       fontSize: Styles.FontSize,
        //       // borderWidth: "7px",
        //       // height:"35px",
        //       height: "30px",
        //       '& MuiOutlinedInput-root': {
        //         borderRadius: '15px', 
        //       },

        //     },
        //   }}
        //   InputProps={{
        //     // sx: {
        //     //     fontSize: "12px"
        //     // },
        //     endAdornment: (
        //   //     <InputAdornment>
        //   //       {search && 
        //   //       <IconButton
        //   //       //   sx={{ paddingLeft: "2px", paddingRight: "0px" }}
        //   //         onClick={() => {
        //   //           setSearch("");
        //   //           setSearchName("");
        //   //         }}
        //   //       >
        //   //         <ClearIcon />
        //   //       </IconButton>
        //   // }

        //   //       <IconButton
        //   //       //   sx={{ paddingLeft: "2px", paddingRight: "0px" }}
        //   //         onClick={(e) => {
        //   //           setSearchName(search);
        //   //         }}
        //   //       >
        //   //         <SearchIcon />
        //   //       </IconButton>
        //   //     </InputAdornment>
        //       <InputAdornment position="end">
        //         {search && (
        //           <IconButton
        //             sx={{ paddingLeft: '2px', paddingRight: '0px' }}
        //             onClick={() => {
        //               setSearch('');
        //               setSearchName('');
        //             }}
        //           >
        //             <ClearIcon />
        //           </IconButton>
        //         )}
        //         {search && (
        //           <IconButton
        //             sx={{ paddingLeft: '2px', paddingRight: '0px' }}
        //             onClick={() => {
        //               setSearchName(search);
        //             }}
        //           >
        //             <SearchIcon />
        //           </IconButton>
        //         )}
        //         {!search && (
        //           <IconButton
        //             sx={{ paddingLeft: '2px', paddingRight: '0px' }}
        //             onClick={() => {
        //               setSearchName(search);
        //             }}
        //             disabled
        //           >
        //             <SearchIcon />
        //           </IconButton>
        //         )}
        //       </InputAdornment>
        //     ),
        //   }}
        // />
        // </FormControl>


        // <FormControl sx={{ float: "right", mr: 1 }} >

        //     <TextField
        //         id="serachInputBox"
        //         type="text"
        //         placeholder={placeholder}
        //         // size='small'
        //         value={search}
        //         onChange={(e) => {
        //             setSearch(e.target.value)
        //         }}


        //         sx={{

        //             // width: "160px",
        //             height: "42px",
        //             boxShadow: 'none',

        //             '& .MuiOutlinedInput-root': {
        //                 borderRadius: '25px',
        //                 background: "linear-gradient(90deg, #e6e9eeff 0%, #99bcf1ff 100%)",


        //                 // border: '1px solid #99bcf1ff',

        //             },

        //         }}


        //         onKeyDown={(e) => {
        //             const { key } = e;
        //             if (key === 'Enter') {
        //                 // debugger
        //                 e.preventDefault();
        //                 // setSearch(e.target.value)
        //                 setSearchName(search)
        //             }
        //         }}

              

        //         inputProps={{
        //             sx: {
        //                 padding: "5px 6px 5px 0px",
        //                 fontSize: "14px",
        //                 fontWeight: 500,
        //                 fontFamily: "Inter",
        //                 height: "30px",
        //                 color: "#393E46",
        //                 '&::placeholder': {
        //                     color: '#393E46',
        //                     opacity: 1,
        //                 }
        //             }
        //         }}


        //         InputProps={{
        //             startAdornment: (
        //                 <InputAdornment position="start">
        //                     <IconButton
        //                         sx={{ color: "#393E46", width: "12px", height: "12px" }}
        //                         onClick={() => {
        //                             setSearchName(search);
        //                         }}
        //                         disabled={!search}
        //                     >
        //                         <Search sx={{ width: "18px", height: "18px" }} />
        //                     </IconButton>
        //                 </InputAdornment>
        //             ),
        //             endAdornment: search && (
        //                 <InputAdornment position="end">
        //                     <IconButton
        //                         sx={{ paddingRight: '4px' }}
        //                         onClick={() => {
        //                             setSearch('');
        //                             setSearchName('');
        //                         }}
        //                     >
        //                         <ClearIcon sx={{ width: "18px", height: "18px" }} />
        //                     </IconButton>
        //                 </InputAdornment>
        //             ),
        //         }}

        //     />
        // </FormControl>


        <FormControl sx={{ float: "right", mr: 1, width: { xs: "100%", sm: "350px", md: "380px" } }}>
  <TextField
    id="searchInputBox"
    type="text"
    placeholder={placeholder || "Search..."}
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        setSearchName(search);
      }
    }}
    sx={{
      "& .MuiOutlinedInput-root": {
        borderRadius: "25px",
        backgroundColor: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease",
        "&:hover": {
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        },
        "&.Mui-focused": {
          border: "1px solid #0059B3",
          boxShadow: "0 0 8px rgba(0, 89, 179, 0.3)",
        },
      },
    }}
    inputProps={{
      sx: {
        padding: "8px 8px 8px 0px",
        fontSize: "14px",
        fontWeight: 500,
        fontFamily: "Inter",
        color: "#393E46",
        "&::placeholder": {
          color: "#8a8a8a",
        },
      },
    }}
    InputProps={{
      startAdornment: (
        <InputAdornment position="start">
          <IconButton
            sx={{
            //   color: "#fff",
              color: "#0059B3",
              width: 36,
              height: 36,
              borderRadius: "50%",
            //   "&:hover": {
            //     color: "#004080",
            //   },
              transition: "0.3s ease",
            }}
            onClick={() => setSearchName(search)}
            disabled={!search}
          >
            <Search sx={{ width: "18px", height: "18px" }} />
          </IconButton>
        </InputAdornment>
      ),
      endAdornment: search && (
        <InputAdornment position="end">
          <IconButton
            sx={{
              color: "#0059B3",
              "&:hover": {
                color: "#cc0000",
              },
              transition: "0.3s ease",
            }}
            onClick={() => {
              setSearch("");
              setSearchName("");
            }}
          >
            <ClearIcon sx={{ width: "18px", height: "18px" }} />
          </IconButton>
        </InputAdornment>
      ),
    }}
  />
</FormControl>





    );
};
