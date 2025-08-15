import React, { useEffect, useState, useCallback } from "react";
import clsx from "clsx";
import { connect, useSelector } from "react-redux";

import { useLocation } from "react-router-dom";
import Swal from 'sweetalert2';



import md5 from 'md5';
// import EventDialog from './EventDialog'
import * as ReactDOMServer from "react-dom/server";

// import { useStyles } from "../../tables/MainTable";
import { AccountCircle, Announcement, Cake, ChevronLeft, ExitToApp, ExpandLess, ExpandMore, Favorite, Home, InsertDriveFile, More, Notifications, Person, Settings, SupervisorAccount } from "@mui/icons-material";
import { Styles } from "../../../constant/GenericStyles";
import { AppBar, Badge, Box, Collapse, CssBaseline, Divider, Drawer, IconButton, List, ListItem, Menu, TextField, Toolbar, Tooltip, Typography } from "@mui/material";
import { MenuItem } from "@material-ui/core";
import { styles, useStyles } from "./styles";
import { withStyles } from '@mui/styles';
import { userService } from "../../../pages/Permission/userServices";
//nav icons


import { setAuthData } from "../../../redux/AuthSlice";

import config from "../../../pages/Permission/config";
function MySVG() {
    return (
        <svg width="1920" height="94" viewBox="0 0 1920 94" fill={Styles.BackgroundColor} xmlns="http://www.w3.org/2000/svg">
            <path d="M1920 94V0L0 0V4.02857L601.74 4.02857C619.272 4.02857 636.166 10.6074 649.08 22.464L706.92 75.5646C719.834 87.4212 736.728 94 754.26 94L1920 94Z" fill={Styles.BackgroundColor} />
        </svg>
    );
}

const navBar = encodeURIComponent(
    ReactDOMServer.renderToStaticMarkup(<MySVG />)
);

function MiniDrawer({ children, ...props }) {
    console.log(props, 'appbar');
    const authData = useSelector((state) => state.authSlice.value);
    //   const { userRole: {  }, dispatch, companyData, companyProfile, companyConfigVariable, siteName = null } = props;
    const { userRole = {}, dispatch, companyData, companyProfile, companyConfigVariable, siteName = null } = props || {};

    const classes = useStyles();
    const [open, setOpen] = React.useState(false);


    //notification popup
    const [openNotificationPopup, setOpenNotificationPopup] = useState(false)

    const [anchorElNotification, setAnchorElNotification] = React.useState(null);

    const [allDashboardNotifications, setAllDashboardNotifications] = useState([])



    const [open1, setOpen1] = React.useState(false);
    const [openMess, setOpenMess] = React.useState(false);
    const [openJob, setJob] = React.useState(false);
    // const [openTask, setOpenTask] = useState(false)
    const [openPayroll, setOpenPayroll] = useState(false);
    const [openAttendance, setOpenAttendance] = useState(false);
    const [openPay, setOpenPay] = useState(false);
    const [openReimbursement, setOpenReimbursement] = useState(false);
    const [openOD, setOpenOD] = useState(false);
    const [openLeave, setOpenLeave] = useState(false);
    const [openAdminLeave, setOpenAdminLeave] = useState();
    const [openTaskList, setOpenTaskList] = useState(false);
    const [openTaskAdmin, setOpenTaskAdmin] = useState(false);
    const [openReimburseAdmin, setOpenReimburseAdmin] = useState(false)
    const [openAttendanceDetails, setOpenAttendanceDetails] = useState();
    const [openAttRe, setOpenAttRe] = useState(false);
    // const [openWeekOff,setOpenWeekOff] = useState(false);
    const [handlePath1, setHandlePath1] = useState()
    const [handlePath2, setHandlePath2] = useState()
    const [handlePath3, setHandlePath3] = useState()
    const [handlePath4, setHandlePath4] = useState()
    const [handlePath5, setHandlePath5] = useState()
    const [handlePath6, setHandlePath6] = useState();
    const [handlePath7, setHandlePath7] = useState();
    const [handlePath8, setHandlePath8] = useState();
    const [handlePath9, setHandlePath9] = useState();
    const [handlePath10, setHandlePath10] = useState();
    const [handlePath11, setHandlePath11] = useState();
    const [handlePath12, setHandlePath12] = useState();
    const [handlePath13, setHandlePath13] = useState();
    const [handlePath14, setHandlePath14] = useState();
    const [handlePath15, setHandlePath15] = useState();
    const [handlePath16, setHandlePath16] = useState();
    const [anchorEl, setAnchorEl] = React.useState(null);
    const [handlePathId, setHandlePathId] = useState()
    const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState(null);
    const location = useLocation();
    const [notificationList, setNotificationList] = useState([]);
    const [anchorNotification, setAnchorNotification] = useState(null);
    const isNotificationOpen = Boolean(anchorNotification);
    const [collapsed, setCollapsed] = React.useState(true);
    const [itemId, setItemId] = React.useState(null);
    const [subItemId, setSubItemId] = useState();
    const [isActiveLink, setIsActiveLink] = useState(false);
    const [handlePath, setHandlePath] = useState();
    const [showModal, setShowModal] = useState(false);
    const [pdf, setPdf] = useState(null);
    const [previewName, setPreviewName] = useState('');
    const [advancePermissions, setAdvancePermissions] = useState([]);
    const [siteN, setSiteN] = useState();
    const [isHr, setIsHr] = useState(false)
    const [newCompanyData, setNewCompanyData] = useState({})
    const [openEvents, setOpenEvents] = useState(false)
    const [messPermissions, setMessPermissions] = useState(false)
    const anchorRef = React.useRef(null);
    const [anchorNot, setAnchorNot] = React.useState(null);
    const [announcementOpen, setAnnouncementOpen] = React.useState(null);
    const AnnouncementpopOpen = Boolean(announcementOpen);
    const [pageNo, setPageNo] = React.useState(1);
    const [pageSize, setPageSize] = React.useState(10);
    const [allAnnouncementList, setAllAnnouncementList] = React.useState([]);
    const [filterDataAdmin, setFilterDataAdmin] = useState([])
    const [filterDataUser, setFilterDataUser] = useState([])

    const state = useSelector(state => state);
    console.log(companyConfigVariable, "showpmscompanyConfig")
 


    let TOP_NAVIGATION_BAR = companyConfigVariable && companyConfigVariable.length > 0 ? companyConfigVariable.find(ele => { return ele?.name == 'TOP_NAVIGATION_BAR' }) : null;
    let REMOVE_APPBAR_IMAGE = companyConfigVariable && companyConfigVariable.length > 0 ? companyConfigVariable.find(ele => { return ele?.name == 'REMOVE_APPBAR_IMAGE' }) : null;





    //     const intervalId = setInterval(() => {
    //       notificationPreferences.getNotification({ companyId: companyId, siteId: siteId, userId: userId }).then((res) => {
    //         if (res) setNotificationList(res);
    //       }).catch((err) => console.log("Error", err));
    //     }, 30000)

    //     return () => clearInterval(intervalId);

    //   }, []);

    //   useEffect(() => {

    //     notificationPreferences.getNotification({ companyId: companyId, siteId: siteId, userId: userId }).then((res) => {
    //       if (res) setNotificationList(res);
    //     }).catch((err) => console.log("Error", err));


    //   }, []);

    //   const handleMarkasRead = (values) => {
    //     notificationPreferences.markAsRead(values).then((res) => {
    //       notificationPreferences.getNotification({ companyId: companyId, siteId: siteId, userId: userId }).then((res) => {
    //         if (res) setNotificationList(res);
    //       }).catch((err) => console.log("Error", err));
    //     })

    //   }
    // const StyledMenu = withStyles({
    //   paper: {
    //     boxShadow: '3px 3px 3px -3px #999, 3px 3px 3px -3px #999, -3px 3px 3px -3px #999',
    //     top: '62px !important'
    //   },
    // })((props) => (
    //   <Menu
    //     elevation={0}
    //     getContentAnchorEl={null}
    //     anchorOrigin={{
    //       vertical: 'bottom',
    //       horizontal: 'center',
    //     }}
    //     transformOrigin={{
    //       vertical: 'top',
    //       horizontal: 'center',
    //     }}
    //     {...props}
    //   />
    // ));

    const StyledMenu = withStyles({
        paper: {
            boxShadow: '3px 3px 3px -3px #999, 3px 3px 3px -3px #999, -3px 3px 3px -3px #999',
            top: announcementOpen ? '-21px !important' : '57px !important',
            width: isNotificationOpen && '364px',
            left: isNotificationOpen ? '1000px' : announcementOpen ? "1150px !important" : '',

        },
    })((props) => (
        <Menu
            elevation={0}
            getContentAnchorEl={null}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'center',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'center',
            }}
            {...props}
        />
    ));


    const handleDrawerOpen = () => setOpen(true);

    //   function getAdvancePermissions() {
    //     companyDataActions.getAdvancePermissionsById().then(res => {
    //       setMessPermissions(res?.data?.isMessPermission || false)
    //       debugger;
    //       let isActive = res && res.data && res.data.isAdvancePermission;
    //       let data = res && res.data && res.data.advancePermission;
    //       if (isActive) {
    //         let filteredPermission = data && data.find(ele => ele.name === 'advancePermission');
    //         if (filteredPermission === undefined || filteredPermission === null) {
    //           setAdvancePermissions(false);
    //         }
    //         else {
    //           setAdvancePermissions(true);
    //         }
    //       }
    //       else {
    //         setAdvancePermissions(true);
    //       }
    //     });
    //   }
    //   function getHrPermission() {
    //     let payload = {
    //       siteId: localStorage.getItem('siteId')
    //     }
    //     companyDataActions.getHrPermission(payload).then(res => {
    //       if (res && res.status == 200) {
    //         localStorage.setItem('isHrPermission', res.data)
    //         setIsHr(res.data)
    //       }
    //       else {
    //         localStorage.setItem('isHrPermission', true)
    //         setIsHr(true)
    //       }

    //     })
    //   }

    const lightenColor = (color, percent) => {
        const num = parseInt(color.slice(1), 16),
            amt = Math.round(2.55 * percent),
            R = (num >> 16) + amt,
            G = ((num >> 8) & 0x00ff) + amt,
            B = (num & 0x0000ff) + amt;

        return `#${(
            0x1000000 +
            (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
            (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
            (B < 255 ? (B < 1 ? 0 : B) : 255)
        )
            .toString(16)
            .slice(1)}`;
    };


 













    const handleDrawerClose = () => setOpen(false);



    const logout = (event) => {
        if (window.confirm("Do you want to logout this session?")) {
            // remove stored items
            localStorage.removeItem("token");
         
        }
    };








    const isMenuOpen = Boolean(anchorEl);
    const handleMobileMenuClose = () => setMobileMoreAnchorEl(null);
    const handleMenuClose = () => {
        setAnchorEl(null);
        handleMobileMenuClose();
    };


    const handleNotificationClose = () => setMobileMoreAnchorEl(null);
    const handleNotification = () => {
        setAnchorNotification(null);
        handleNotificationClose();
    };



 






   







    return (
        <div className={classes.root}>
            <CssBaseline />
            {/* <PreviewPolicyPdfModal previewName={previewName} pdf={pdf} showModal={showModal} handleShowModal={handleShowModal} /> */}
            <AppBar
                // style={{ backgroundColor: "#314148", width: '100%' }}
                style={{
                    backgroundColor: "rgba(0, 0, 0, 0.87)",
                    // background: require('./newAppBarIcons/headerMain.svg'),
                    width: '100%'
                }}
                position="fixed"
                className={clsx(classes.appBar, {
                    [classes.appBarShift]: open,
                })}
            >

                {/* <NewNavbar /> */}
                {/* {TOP_NAVIGATION_BAR &&   <>
        <NewNavbar
        siteName={siteName}
        SHOW_SWITCH_MODULE={SHOW_SWITCH_MODULE}
        handleAnnocement={handleAnnocement}
        roles={roles}
        handleClickNotification={handleClickNotification}
        showCompanySOP={showCompanySOP}
        companyProfile={companyProfile}
        showMissionVision={showMissionVision}
        showLeavePolicy={showLeavePolicy}
        />
        <NavbarItems 
         filterDataAdmin={filterDataAdmin}
         filterDataUser={filterDataUser}
         roleName={roleName}
         roleId={roleId}
         handlePMSNavigation={handlePMSNavigation}
         handleRedirect={handleRedirect}
         showLeavePolicy={showLeavePolicy}
         messPermissions={messPermissions}
        />
        </>} */}



                <Toolbar style={{
                    minHeight: 50,
                    backgroundImage: !REMOVE_APPBAR_IMAGE && `url("data:image/svg+xml,${navBar}")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    backgroundColor: REMOVE_APPBAR_IMAGE ? localStorage.getItem("headerColor") : 'white',
                    color: 'black',
                    paddingLeft: '29px !important',
                    // display:TOP_NAVIGATION_BAR ? "none" :"flex"
                }} >




                    {/* <img style={{position:'absolute', width:'100%'}} src={require('../../img/Navbar.svg')} /> */}
                    {TOP_NAVIGATION_BAR ? "" : (!open ? <IconButton
                        color="inherit"
                        style={{ color: REMOVE_APPBAR_IMAGE ? "white" : "" }}
                        aria-label="open drawer"
                        onClick={handleDrawerOpen}
                        edge="start"
                        className={clsx(classes.menuButton, {
                            [classes.hide]: open,
                        })}
                    >
                        <Menu />
                    </IconButton> : <IconButton
                        color="inherit"
                        style={{ color: REMOVE_APPBAR_IMAGE ? "white" : "" }}
                        aria-label="Close drawer"
                        onClick={handleDrawerClose}
                        edge="start"
                        className={clsx(classes.menuButton)}
                    >
                        <ChevronLeft />
                    </IconButton>)}
                    {/* <img
                        onClick={() => role == 1 ? handleRedirect("/dashBoard") : handleRedirect("/attendance")}
                        src={companyData && companyData.headerLogo || require('./newAppBarIcons/nyggs_logo_new1.png')}
                        alt='Company logo'
                        style={{ height: '3rem', cursor: "pointer", marginTop: '3px' }}
                    /> */}

                    <div
                        style={{ display: "flex", flexGrow: 1, justifyContent: "flex-end", backgroundColor: "" }}
                    >
                        {/* <div className={classes.sectionMobile}>
                            <IconButton
                                aria-label="show more"
                                aria-controls={mobileMenuId}
                                aria-haspopup="true"
                                onClick={handleMobileMenuOpen}
                                color="inherit"
                            >
                                <More />
                            </IconButton>
                        </div> */}
                    </div>

                    <div className={classes.sectionDesktop}>
                        <div
                            style={{ backgroundColor: "", display: "flex", flexDirection: "row" }}
                        //   style={styles.cntainer}
                        >
                            {<>



                                {(companyProfile && companyProfile.vision && companyProfile.vision.path) && <img onClick={() => {
                                    setPreviewName("Mission & Vision")
                                    setPdf(companyProfile && companyProfile.vision && companyProfile.vision.path);
                                    setShowModal(true)
                                }} 
                                // src={require('./newAppBarIcons/Mission.svg')} 
                                style={{ cursor: 'pointer' }} width="33" height="24" />}
                                {companyProfile && companyProfile.policy && companyProfile.policy.path && <img onClick={() => {
                                    if (localStorage.getItem('companyId') == 3) {
                                        setPreviewName("HR Rule Book")
                                    } else if (localStorage.getItem('companyId') == 18) {
                                        setPreviewName("HR policies & Procedures")
                                    }
                                    else {
                                        setPreviewName("Leave Policy")
                                    }
                                    setPdf(companyProfile && companyProfile.policy && companyProfile.policy.path);
                                    setShowModal(true)
                                }}
                                    // src={require('./newAppBarIcons/Policy.svg')}

                                    style={{ cursor: 'pointer' }} width="45" height="24" />}
                            </>}
                            {/* <Badge badgeContent={notificationList && notificationList.unreadCount} color="secondary">
                <NotificationsIcon sx={{ color: "white", backgroundColor: "white" }} style={styles.notification} onClick={handleClickNotification} />
              </Badge> */}
                            {/* {allAnnouncementList?.data?.length > 0 && <IconButton
                size="medium"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={(event) => handleAnnocement(event, "announcement")}
                //  onBlur = {(event)=>handleNotification(event)}
                color="inherit"
                sx={{
                  position: "fixed",
                  right: "100px",
                  top: "3px",
                  cursor: "pointer",
                  fontSize: "30px",
                }}
              >
                {allAnnouncementList?.data?.length > 0 && <Badge color="secondary" badgeContent={1} >
                  <img src={announcement} sx={{ width: '25px', height: '25px', color: "white", backgroundColor: "white" }} style={styles.notification} />
                  <NotificationsIcon sx={{ color: "white", backgroundColor: "white" }} style={styles.notification} onClick={handleClickNotification} />
                </Badge>}
              </IconButton>} */}
                            <StyledMenu
                                anchorEl={anchorNot}
                                // keepMounted
                                // style={{width:418}}
                                open={AnnouncementpopOpen}
                                onClose={() => setAnnouncementOpen(false)}
                                className='profile'

                            >
                                {/* <Announcement
                                    anchorEl={anchorNot}
                                    notificationOpen={AnnouncementpopOpen}
                                    allAnnouncementList={allAnnouncementList}
                                    pageSize={pageSize}
                                    setPageSize={setPageSize}
                                /> */}
                            </StyledMenu>


                            <StyledMenu
                                anchorEl={anchorNotification}
                                keepMounted
                                // style={{width:418}}
                                open={isNotificationOpen}
                                onClose={handleNotification}
                                className='profile'
                                sx={{ zIndex: 1, display: AnnouncementpopOpen ? "" : "none" }}
                            >

                            </StyledMenu>
                   



                        



                            <MenuItem >
                            <Person sx={{color:"white"}}/>
                            
                            </MenuItem>


                            <MenuItem onClick={logout}>
                                <ExitToApp
                                    style={{ color: "white" }}
                                //   style={styles.logout} 
                                />
                                <span
                                    style={{ color: "white" }}
                                //   style={styles.menuItem}
                                >Logout</span>
                            </MenuItem>









                            {isMenuOpen && <div style={styles.angle} />}
                            <StyledMenu
                                anchorEl={anchorEl}
                                keepMounted
                                open={isMenuOpen}
                                onClose={handleMenuClose}
                                className='profile'
                            >
                                <p
                                // style={styles.p}
                                ></p>
                                <span
                                >
                                    <Divider
                              
                                        orientation="vertical" flexItem />
                                </span>
                                <MenuItem onClick={() => window.open('/userprofile', '_self')}>
                                    <AccountCircle
                                    /><span
                               
                                    >Profile</span>
                                </MenuItem>
        

                            </StyledMenu>
                        </div>
                    </div>
                </Toolbar>




            </AppBar>





            <Box sx={{ flexGrow: 1, marginY: '40px', padding: '20px' }} onClick={() => dispatch(setAuthData({ ...authData, open: false }))}>
                {children}
            </Box>

            {/* <NotificationPopup allDashboardNotifications={allDashboardNotifications} setAllDashboardNotifications={setAllDashboardNotifications} open={openNotificationPopup} setOpen={setOpenNotificationPopup} anchorEl={anchorElNotification} setAnchorEl={setAnchorElNotification} /> */}

            {/* <EventDialog
        openEvents={openEvents}
        handleCloseEventDialog={handleCloseEventDialog}
      /> */}





        </div >
    );
}

const mapStateToProps = (state) => {
    return {
        userRole: state.userDetail,
        companyData: state.companyDataList && state.companyDataList.companyData,
        companyConfigVariable: state.companyDataList && state.companyDataList && state.companyDataList.companyVaraiblesData,
        companyProfile: state.companyDataList && state.companyDataList.companyProfile
    };
};

export default connect(mapStateToProps, null)(MiniDrawer);
