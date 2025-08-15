import { Autocomplete, Button, Checkbox, FormControlLabel, FormGroup, Grid, IconButton, InputAdornment, Paper, TextField, Typography } from '@mui/material'
import { Box } from '@mui/system'
import React, { useEffect, useState } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import PermissionCard from './PermissionCard';
import axios from 'axios';
// import { persmissionAction } from '../../_actions/Permission.action'
import ClearIcon from '@mui/icons-material/Clear';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import GenericAutocomplete from '../../common_components/input_fields/GenericAutocomplete';
import { setAuthData } from '../../redux/AuthSlice';
import GenericTextfield from '../../common_components/input_fields/GenericTextfield';
import TitleHeading from '../../common_components/heading/TitleHeading';




const Permission = ({data}) => {


    const [listData, setListData] = useState([]);
    const [filterListData, setFilterListData] = useState([]);
    const [siteList, setSiteList] = useState([]);
    const [selectedSite, setSelectedSite] = useState(null);
    const [roleList, setRoleList] = useState([]);
    const [selectedRole, setSelectedRole] = useState(null);
    const [searchData, setSearchData] = useState("");
  const [alertData, setAlertData] = useState({ message: "", open: false, status: '' })

const dispatch = useDispatch();
    // AUTH DATA AND FROM LOGIN
const authData = useSelector((state) => state.authSlice.value);

    const cID = authData?.companyId



    const saveEntityData = (cardItem) => {
        let payload = {
            entityId: cardItem?.entityId,
            operationIds: (cardItem?.operations?.filter((val) => val?.permissionMode))?.map((fval) => fval.id),
            roleId: selectedRole?.id,
            siteId: selectedSite?.id,
        }
        // persmissionAction.addAndUpdate(payload).then((res) => {
        //     debugger;
        //     if (res.status === 200) {
        //         let  isFromAPI = true
        //         getAllEntityData(selectedSite?.id, selectedRole?.id,isFromAPI);
        //         setAlertData({
        //             message:
        //               res?.message || "Something went wrong, Please try again",
        //             open: true,
        //             status:'success'
        //           });
        //           setTimeout(() => {
        //             setAlertData({ message: "", status: false,statusMsg:'error' });
        //           }, 2000);
        //     }
        //      else {
        //         setAlertData({
        //           message:
        //             res?.message || "Something went wrong, Please try again",
        //           open: true,
        //           status:'error'
        //         });
        //         setTimeout(() => {
        //           setAlertData({ message: "", status: false,statusMsg:'error' });
        //         }, 2000);
        //       }

        // })
    }


    //function for fetch all site list
    // const getAllSites = () => {

    //     persmissionAction.fetchSite(cID).then((resItems) => {
    //         if (resItems.status === 200) {
    //             setSiteList(resItems.data.data)
    //             // setSelectedSite({ id: authData?.siteId, name: authData?.siteName })
    //         } else {

    //         }
    //     })  
    // }

    // function for handle search fields
    const searchNameHandle = (searchVal,key) => {
        // debugger
        // setIsLoader(false);
        setSearchData(searchVal);

        if (searchData) {
            // debugger
            let m = (listData?.filter(val => {
                let temp = ((val.name).toLowerCase().indexOf(searchVal.toLowerCase()))
                return temp !== -1;
            })) ?? []
            setFilterListData([...m]);
        }
        else {
            setFilterListData([...listData]);
        }

    }

    //function for fetch all role list
    // const getAllRoles = () => {

    //     persmissionAction.fetchRole(cID).then((resItems) => {
    //         if (resItems.status === 200) {
    //             setRoleList(resItems.data.data)
    //             data?.roleValue ? setSelectedRole({...data?.roleValue,name:data?.roleValue?.roleName}) :setSelectedRole(resItems.data.data[0])

    //         } else {

    //         }
    //     })
    // }

    //function for get all entity Data
    // const getAllEntityData = (siteId, roleId, isFromAPI) => {
    //     let payload = {
    //         siteId: siteId,
    //         roleId: roleId,
    //         moduleId: 3
    //     }
    //     persmissionAction.fetchEntity(payload, 'authority/permission/getRoleEntity').then((res) => {
    //         if (res?.data?.status === 200) {
    //             // debugger;
    //             setListData(res?.data?.data);
    //             let temp = {}  ;
    //             let itemList =  res?.data?.data?.map((item)=>{
    //               let operationslist={};
    //              let n = item?.operations?.map((val)=>{
    //               operationslist[val?.id]= val?.permissionMode
    //                })
                 
    //               temp[item?.entityId] = {name:item?.name,...operationslist}
    //             })

    //             console.log("isFromAPI",isFromAPI);
    //             if(isFromAPI){
    //               dispatch(
    //                 setAuthData({ ...authData,permissionList:temp })
    //               );
    //             }
    //         }

    //     })
    // }

    useEffect(() => {
        searchNameHandle(searchData)

    }, [searchData, listData])

    useEffect(() => {
        // debugger
        if (selectedRole?.id && (selectedSite?.siteId||selectedSite?.id)) {
            // getAllEntityData(selectedSite?.siteId||selectedSite?.id, selectedRole?.id);


        }

    }, [selectedSite, selectedRole])


    useEffect(() => {
        // getAllSites();
        // getAllRoles();

    }, [])

    useEffect(()=>{
        
        
        data?.site?.id ? setSelectedSite({...data?.site,siteId:data?.site?.id}):  setSelectedSite({ siteId: authData?.siteId, name: authData?.siteName ?? "" });
        data?.roleValue ? setSelectedRole({...data?.roleValue,name:data?.roleValue?.roleName}) :setSelectedRole(roleList[0])
    },[data])

    console.log(selectedRole,selectedSite, "selectedList data");


    console.log("selectedRoleselectedRole",selectedRole);

    return (
        <Box sx={{margin:'20px'}}>
             {/* <TitleHeading title={"Permission"}/> */}
            <Paper   elevation={0} >
               
                <Grid container spacing={3} sx={{position:'sticky',top:'0px',zIndex:'1000',backgroundColor:'white'}}>

                    <Grid item xs={2} >
                        <GenericAutocomplete
                           
                            size="small"
                          disabled={data?.site?true:false }
                            disablePortal={false}
                            id="combo-box-demo"
                            
                            disableClearable={true}
                            options={siteList}
                            getOptionLabel={(option) => option.name}
                            value={selectedSite}
                            //   style={{ width: 250 }}
                            onChange={(event, value) => { setSelectedSite(value ? value : {}) }}
                           
                                />
                    </Grid>

                    <Grid item xs={2}>
                        <GenericAutocomplete
                          
                            disabled={data?.roleValue?true:false }
                            size="small"
                            disablePortal={false}
                            id="combo-box-demo"
                         
                            disableClearable={true}
                            options={roleList}
                            getOptionLabel={(option) => option.name}
                            value={selectedRole}
                            onChange={(event, value) => { setSelectedRole(value ? value : {}) }}
                            //    style={{ width: 250 }}
                           
                        />
                    </Grid>
                    <Grid item xs={2}>
                        <GenericTextfield
                         
                           
                            size="small"
                            variant="outlined"
                            // style={{ width: 250 }}
                            // className={classes.searchBarCheklist}
                            label="Search"
                            placeholder="Search"
                            value={searchData}
                            onChangeHandle={(value) => { searchNameHandle(value,"Name") }}
                            // margin='dense'

                            InputProps={{
                                endAdornment: (
                                    <InputAdornment>
                                        <IconButton
                                            onClick={() => { searchNameHandle("") }}
                                        >
                                            <ClearIcon />
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                        />
                    </Grid>
                    <Grid item xs={3} sx={{display:"flex"}}> 
                    {data && <Box sx={{fontWeight:'bold',display:'flex',alignItems:'center'}}> {`Employee : ${data?.employeeName}`}</Box>}
                    </Grid>


                    <Grid item xs={4} ></Grid>
                    </Grid>
                    {filterListData?.map((val, moduleIndex) => {
                        return <Grid key={val?.entityId} item xs={12}>
                            <PermissionCard cardItem={val} setListData={setListData} moduleIndex={moduleIndex}  />
                        </Grid>
                    })}

               
            </Paper>
            {/* {alertData.status && <SuccessErrorAlert alertData={alertData}  setAlertData={setAlertData} />} */}
        </Box>
    )
}

export default Permission