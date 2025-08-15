import React, { useEffect, useState, useCallback } from "react";
import clsx from "clsx";
import { connect, useSelector } from "react-redux";
// import { history } from "../../_helpers";
// import {
//   Drawer, AppBar, Toolbar, List, CssBaseline, Divider, IconButton, ListItem, ListItemIcon, ListItemText,
//   MenuItem, Menu, Tooltip, Collapse, withStyles, Button, TextField
// } from "@material-ui/core";
// import ChevronLeftIcon from "@material-ui/icons/ChevronLeft";
// import AccountCircle from "@material-ui/icons/AccountCircle";
// import MoreIcon from "@material-ui/icons/MoreVert";
import { useLocation } from "react-router-dom";
// import ExitToAppIcon from "@material-ui/icons/ExitToApp";
// import { userActions } from "../../_actions/userRole.action";
// import ExpandLess from "@material-ui/icons/ExpandLess";
// import ExpandMore from "@material-ui/icons/ExpandMore";
// import StarBorder from "@material-ui/icons/StarBorder";
// import MenuIcon from '@material-ui/icons/Menu';
// import { styles, useStyles } from './styles';
// import NotificationsIcon from '@material-ui/icons/Notifications';
// import CakeIcon from '@material-ui/icons/Cake';
// import Badge from '@material-ui/core/Badge';
// import Footer from './Footer';
// import PMS_Icon from "../main/icons/PMS_Icon.svg"
import * as ReactDOMServer from "react-dom/server";
import Swal from 'sweetalert2'
// import SupervisorAccountIcon from '@material-ui/icons/SupervisorAccount';
// import { AutocompleteStyle, Buttonstyling, PaginationContainerStyle } from "../Styles/styles";

// import {
//   handleSecDropDown, empArr, attendanceDetailsArr, attendanceArr, reimburseAdminArr, listReimbursementArr,
//   leaveAdminArr, taskAdminArr, taskListArr, taskUserArr, leaveUserArr, leaveArr, reimbursementArr, reimburseArr,
//   myReimburseArr, weekofArr, openODArr, openPayArr, openAttendanceArr, messArr, messListArr, openJobArr,
//   requistionArr, openingArr, candidateArr, openPayrollArr, weekOffArr, salaryArr, tncArr, attendanceApproveArr,
//   leaveConfigArr, leaveApproverArr, missedAttRe, overTimeAttendanceArr
// } from './config';
// import SideBar from './sideBar';
// import NotificationPopUp from './notificationPopUp';
// import { notificationPreferences } from "../../_actions/notificationPreferences.action";
// import SettingsIcon from '@material-ui/icons/Settings';
// import PreviewPolicyPdfModal from "./previewPolicyPdfModal";
// import { sampleBase64pdf } from "./sampleBase64pdf";
// import { samplePdf } from './sample';
// import { companyDataActions } from "../../_actions/companyData.actions";
// import { getSiteDetails } from '../../_actions/employee.actions';
// import { useSelector } from "react-redux";
// import { logout1 } from "../../_actions";
// import { AtsActions } from "../../_actions/ats.actions";
import md5 from 'md5';
// import EventDialog from './EventDialog'
// import * as ReactDOMServer from "react-dom/server";
// import { TableHeaderColor } from "../Styles/styles";
// import { userService } from "../../_services";
// import Announcement from "./Announcement";
// import announcement from "../../_components/main/icons/volume icon.svg"
// import Announcement_Icon from "../main/icons/announcement.svg"
import { debounce, filter } from "lodash";
import HorizontalNavbar from "./HorizontalNavbar";
// import { AccountCircle, Cake, ChevronLeft, ExpandLess, ExpandMore, More, Notifications, Settings, ViewSidebar } from "@mui/icons-material";
import { AppBar, Badge, Box, Collapse, CssBaseline, Divider, Drawer, IconButton, List, ListItem, Menu, MenuItem, TextField, Toolbar, Tooltip, Typography } from "@mui/material";
import { useStyles } from "../tables/MainTable";
import { withStyles } from "@mui/styles";
import { Styles } from "../../constant/GenericStyles";
import { AccountCircle, Announcement, Cake, ChevronLeft, ExpandLess, ExpandMore, More, Notifications, Settings, SupervisedUserCircle, ViewSidebar } from "@mui/icons-material";
import SideBar from "./sideBar";
import { setAuthData } from "../../redux/AuthSlice";


//nav icons
import investigationDataReportImage from '../ProjectIcons/Data Investigation Report.svg'
import activityCostAnalysisReportImage from '../ProjectIcons/Activity Cost Analysis Report.svg'
import boqAnalysisReportImage from '../ProjectIcons/BOQ Analysis Report.svg'
import investigationProcessReportImage from '../ProjectIcons/Generate Revision Report.svg'
import reportImage from '../ProjectIcons/Report.svg'
import resourceRequirementImage from '../ProjectIcons/Resource Requirement.svg'



function MySVG() {
  return (
    <svg width="1920" height="94" viewBox="0 0 1920 94" fill={Styles.BackgroundColor} xmlns="http://www.w3.org/2000/svg">
      <path d="M1920 94V0L0 0V4.02857L601.74 4.02857C619.272 4.02857 636.166 10.6074 649.08 22.464L706.92 75.5646C719.834 87.4212 736.728 94 754.26 94L1920 94Z" fill={Styles.backgroundColor} />
    </svg>
  );
}

const navBar = encodeURIComponent(
  ReactDOMServer.renderToStaticMarkup(<MySVG />)
);

function MiniDrawer({ children, ...props }) {
  console.log(props, 'appbar');

  const authData = useSelector((state) => state.authSlice.value);
  const { userRole: dispatch = () => { }, companyData, companyProfile, companyConfigVariable, siteName = null } = props;
  const classes = useStyles();
  const [open, setOpen] = React.useState(false);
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
  let companyDataList = state?.companyDataList?.companyData
  const selectedEmpForSite = state.employee && state.employee.selectedEmpTypeforSiteArr;


  let showAtsRequisition = companyConfigVariable && companyConfigVariable.length > 0 ? companyConfigVariable.filter(ele => { return ele.id === 114 && parseInt(ele.value) === 1 ? true : false }) : null;
  let SHOW_MESS_USER = companyConfigVariable && companyConfigVariable.length > 0 ? companyConfigVariable.find(ele => { return ele?.name == 'SHOW_MESS_USER' }) : null;
  let SHOW_PMS_OPTION = companyConfigVariable && companyConfigVariable.length > 0 ? companyConfigVariable.find(ele => { return ele?.name == 'SHOW_PMS_OPTION' }) : null;
  let ANNOUNCEMENTS = companyConfigVariable && companyConfigVariable.length > 0 ? companyConfigVariable.find(ele => { return ele?.name == 'ANNOUNCEMENTS' }) : null;
  let TOP_NAVIGATION_BAR = companyConfigVariable && companyConfigVariable.length > 0 ? companyConfigVariable.find(ele => { return ele?.name == 'TOP_NAVIGATION_BAR' }) : null;



  const selectedTender = localStorage.getItem("selectedTenderId")
  const storedTenderDetails = JSON.parse(localStorage.getItem('tenderDetails'));

  const selectedTenderStatus = storedTenderDetails?.status?.name

  const selectedTenderName = storedTenderDetails?.name

  console.log(storedTenderDetails, "selectedTenderNameeee")

  //static data
  const data = [
    {
      "id": 51310,
      "name": "Tenders",
      "pageUrl": "/tender-enquiry",
      "appFuctionalityId": 1,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Dashboard_1680608088267.svg",
      "parentId": null,
      "serialNo": 1,
      "isActive": true,
      "subFunctionalities": null
    },
    // {
    //   "id": 51311,
    //   "name": "Reports",
    //   "pageUrl": "",
    //   "appFuctionalityId": 2,
    //   "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Reports_1680608088268.svg",
    //   "parentId": null,
    //   "serialNo": 2,
    //   "isActive": true,
    //   "subFunctionalities": [
    //     {
    //         "id": 51345,
    //         "name": "Investigation Process",
    //         "pageUrl": "/investigation-process-report",
    //         "appFuctionalityId": 36,
    //         "icon": investigationProcessReportImage,
    //         "parentId": 52171,
    //         "serialNo": 36,
    //         "isActive": true,
    //         "subFunctionalities": null
    //     },
    //     {
    //         "id": 51352,
    //         "name": "Investigation Data",
    //         "pageUrl": "/investigation-data-report",
    //         "appFuctionalityId": 43,
    //         "icon": investigationDataReportImage,
    //         "parentId": 52171,
    //         "serialNo": 43,
    //         "isActive": true,
    //         "subFunctionalities": null
    //     },
    //     {
    //         "id": 51393,
    //         "name": "BOQ Rate Analysis",
    //         "pageUrl": "/boq-rate-analysis-report",
    //         "appFuctionalityId": 84,
    //         "icon": boqAnalysisReportImage,
    //         "parentId": 52171,
    //         "serialNo": 84,
    //         "isActive": true,
    //         "subFunctionalities": null
    //     },
    //     {
    //         "id": 51398,
    //         "name": "Activity Cost Analysis",
    //         "pageUrl": "/activity-cost-analysis-report",
    //         "appFuctionalityId": 89,
    //         "icon": activityCostAnalysisReportImage,
    //         "parentId": 52171,
    //         "serialNo": 89,
    //         "isActive": true,
    //         "subFunctionalities": null
    //     }
    // ]
    // },
    // {
    //   "id": 51312,
    //   "name": "Resource Requirement",
    //   "pageUrl": "/resource-requirement-report",
    //   "appFuctionalityId": 3,
    //   "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Settings_1680608088269.svg",
    //   "parentId": null,
    //   "serialNo": 3,
    //   "isActive": true,
    //   "subFunctionalities": null
    // },
    {
      "id": 51313,
      "name": "Enquiry Status ",
      "pageUrl": "/general-enquiry-status-report",
      "appFuctionalityId": 4,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/UserManagement_1680608088270.svg",
      "parentId": null,
      "serialNo": 4,
      "isActive": true,
      "subFunctionalities": null
    },
    {
      "id": 51314,
      "name": "Revision",
      "pageUrl": "/generate-revision-report",
      "appFuctionalityId": 5,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Notifications_1680608088271.svg",
      "parentId": null,
      "serialNo": 5,
      "isActive": true,
      "subFunctionalities": null
    },
    {
      "id": 51315,
      "name": "Lost Bid Analysis",
      "pageUrl": "/generate-lost-bid-analysis-report",
      "appFuctionalityId": 6,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Projects_1680608088272.svg",
      "parentId": null,
      "serialNo": 6,
      "isActive": true,
      "subFunctionalities": null
    },
    {
      "id": 51316,
      "name": "Tender Abstract",
      "pageUrl": "/tender-abstract-report",
      "appFuctionalityId": 7,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Tasks_1680608088273.svg",
      "parentId": null,
      "serialNo": 7,
      "isActive": true,
      "subFunctionalities": null
    },
    {
      "id": 51317,
      "name": "Tender Submission",
      "pageUrl": "/tender-submission",
      "appFuctionalityId": 8,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Documents_1680608088274.svg",
      "parentId": null,
      "serialNo": 8,
      "isActive": true,
      "subFunctionalities": null
    },
    // {
    //   "id": 51318,
    //   "name": "Tender Cost Summary",
    //   "pageUrl": "/tender-cost-summary",
    //   "appFuctionalityId": 9,
    //   "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Help_1680608088275.svg",
    //   "parentId": null,
    //   "serialNo": 9,
    //   "isActive": true,
    //   "subFunctionalities": null
    // },
    // {
    //   "id": 51319,
    //   "name": "Configuration",
    //   "pageUrl": "",
    //   "appFuctionalityId": 10,
    //   "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Analytics_1680608088276.svg",
    //   "parentId": null,
    //   "serialNo": 10,
    //   "isActive": true,
    //   "subFunctionalities": [
    //     {
    //         "id": 51345,
    //         "name": "Permission",
    //         "pageUrl": "/permission",
    //         "appFuctionalityId": 36,
    //         "icon": reportImage,
    //         "parentId": 52171,
    //         "serialNo": 36,
    //         "isActive": true,
    //         "subFunctionalities": null
    //     },
    //     {
    //         "id": 51352,
    //         "name": "Label Configuration",
    //         "pageUrl": "/generic-field",
    //         "appFuctionalityId": 43,
    //         "icon": reportImage,
    //         "parentId": 52171,
    //         "serialNo": 43,
    //         "isActive": true,
    //         "subFunctionalities": null
    //     },
    //   ]
    // }
  ]



  const approvedData = [


    {
      "id": 51310,
      "name": "Tenders",
      "pageUrl": "/tender-enquiry",
      "appFuctionalityId": 1,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Dashboard_1680608088267.svg",
      "parentId": null,
      "serialNo": 1,
      "isActive": true,
      "subFunctionalities": null
    },


    {
      "id": 51314,
      "name": "Project Cost",
      "pageUrl": "/lmps-site",
      "appFuctionalityId": 9,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Help_1680608088275.svg",
      "parentId": null,
      "serialNo": 9,
      "isActive": true,
      "subFunctionalities": null
    },

    {
      "id": 51315,
      "name": "Miscellaneous Cost",
      "pageUrl": "/miscellaneous-cost",
      "appFuctionalityId": 9,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Help_1680608088275.svg",
      "parentId": null,
      "serialNo": 9,
      "isActive": true,
      "subFunctionalities": null
    },

    {
      "id": 51316,
      "name": "Master Checklist",
      "pageUrl": "/master-checklist",
      "appFuctionalityId": 9,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Help_1680608088275.svg",
      "parentId": null,
      "serialNo": 9,
      "isActive": true,
      "subFunctionalities": null
    },

    {
      "id": 51312,
      "name": "Investigation Process",
      "pageUrl": "/investigation-process",
      "appFuctionalityId": 9,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Help_1680608088275.svg",
      "parentId": null,
      "serialNo": 9,
      "isActive": true,
      "subFunctionalities": null
    },

    {
      "id": 51319,
      "name": "Configuration",
      "pageUrl": "",
      "appFuctionalityId": 10,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Analytics_1680608088276.svg",
      "parentId": null,
      "serialNo": 10,
      "isActive": true,
      "subFunctionalities": [
        {
          "id": 51345,
          "name": "Permission",
          "pageUrl": "/permission",
          "appFuctionalityId": 36,
          "icon": reportImage,
          "parentId": 52171,
          "serialNo": 36,
          "isActive": true,
          "subFunctionalities": null
        },
        {
          "id": 51352,
          "name": "Label Configuration",
          "pageUrl": "/generic-field",
          "appFuctionalityId": 43,
          "icon": reportImage,
          "parentId": 52171,
          "serialNo": 43,
          "isActive": true,
          "subFunctionalities": null
        },
      ]
    },

    {
      "id": 51313,
      "name": "Investigation Data",
      "pageUrl": "/investigation-data",
      "appFuctionalityId": 9,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Help_1680608088275.svg",
      "parentId": null,
      "serialNo": 9,
      "isActive": true,
      "subFunctionalities": null
    },

    {
      "id": 51399,
      "name": "Tender Cost Analysis",
      "pageUrl": "/resource-requirement-report",
      "appFuctionalityId": 3,
      "icon":resourceRequirementImage,
      "parentId": null,
      "serialNo": 3,
      "isActive": true,
      "subFunctionalities": null
    },






    {
      "id": 51311,
      "name": "Reports",
      "pageUrl": "",
      "appFuctionalityId": 2,
      "icon": "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Reports_1680608088268.svg",
      "parentId": null,
      "serialNo": 2,
      "isActive": true,
      "subFunctionalities": [
        {
          "id": 51345,
          "name": "Investigation Process",
          "pageUrl": "/investigation-process-report",
          "appFuctionalityId": 36,
          "icon": investigationProcessReportImage,
          "parentId": 52171,
          "serialNo": 36,
          "isActive": true,
          "subFunctionalities": null
        },
        {
          "id": 51352,
          "name": "Investigation Data",
          "pageUrl": "/investigation-data-report",
          "appFuctionalityId": 43,
          "icon": investigationDataReportImage,
          "parentId": 52171,
          "serialNo": 43,
          "isActive": true,
          "subFunctionalities": null
        },
        {
          "id": 51393,
          "name": "BOQ Rate Analysis",
          "pageUrl": "/boq-rate-analysis-report",
          "appFuctionalityId": 84,
          "icon": boqAnalysisReportImage,
          "parentId": 52171,
          "serialNo": 84,
          "isActive": true,
          "subFunctionalities": null
        },
        {
          "id": 51398,
          "name": "Activity Cost Analysis",
          "pageUrl": "/activity-cost-analysis-report",
          "appFuctionalityId": 89,
          "icon": activityCostAnalysisReportImage,
          "parentId": 52171,
          "serialNo": 89,
          "isActive": true,
          "subFunctionalities": null
        },
   
      ]
    },













  ]

















  function toggleCollapse(e, id) {
    if (id === itemId && isActiveLink === true) {
      setCollapsed(true)
      setItemId(null);
      setIsActiveLink(false);
    }
    else {
      setCollapsed(false);
      setItemId(id);
      setIsActiveLink(true);
    }

  }
  let pathId = localStorage.getItem('pathId') ? parseInt(localStorage.getItem('pathId')) : 0;
  const companyId = localStorage.getItem('companyId');
  const siteId = localStorage.getItem('siteId');
  const userId = localStorage.getItem('userId');

  //   useEffect(() => {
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



  //   useEffect(() => {
  //     getHrPermission()
  //     // dispatch(userActions.fetchUserRole());

  //     getAdvancePermissions();
  //     setHandlePath(location.pathname);
  //     setItemId(parseInt(localStorage.getItem('barId')));
  //     setSubItemId(parseInt(localStorage.getItem('subItemId')));
  //     setCollapsed(false);


  //     if (parseInt(localStorage.getItem('barId'))) {
  //       setIsActiveLink(true);
  //     }
  //     // if(siteName) {
  //     //   setSiteN(siteName);
  //     // }

  //   }, []);
  // useEffect(() => {
  //   localStorage.setItem('headerColor',companyData && companyData.colourTheme && companyData.colourTheme[0].colourCode)

  // },[])

  const roleName = sessionStorage.getItem("roleName") || localStorage.getItem('roleName');
  const roleId = sessionStorage.getItem("roleId") || localStorage.getItem('roleId');
  const username = localStorage.getItem("username");
  const isTrialCompany = localStorage.getItem('isTrialCompany')
  localStorage.setItem('pathName', '/employees')

  const handleDrawerClose = () => setOpen(false);

  const logout = (event) => {
    if (window.confirm("Do you want to logout this session?")) {
      let isTrialCompany = localStorage.getItem('isTrialCompany');
      if (isTrialCompany) {
        window.open("/signInAutomaticOnboarding", "_self");
      }
      else {
        // localStorage.clear();
        // sessionStorage.clear();
        // dispatch(logout1(selectedEmpForSite));
        // dispatch(getSiteDetails(selectedEmpForSite));
        // window.open("/", "_self");

      }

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
  const handleClickNotification = event => setAnchorNotification(event.currentTarget);

  const handleMobileMenuOpen = (event) => setMobileMoreAnchorEl(event.currentTarget);
  const mobileMenuId = "primary-search-account-menu-mobile";
  const handleClick = (event) => setAnchorEl(event.currentTarget);

  let userDetails = {};
  let companyLogo = '';
  try {
    userDetails = JSON.parse(localStorage.getItem('userDetails'));
    companyLogo = userDetails.company.headerLogo
  } catch (err) {
    userDetails = localStorage.getItem('userDetails')
  }
  const text = {
    color: '#fff'
  };
  const handleRedirect = pathname => window.open(pathname, '_self');
  const mail = '';
  let role = localStorage.getItem('roleId') || 2;


  const getExpandIcon = (data, isStatic) => {
    let expandIcon;
    if ((isStatic === true)) {
      expandIcon = (!collapsed && (data && data[0] && data[0].id === itemId)) ? (
        <ExpandLess
          className={
            "sidebar-item-expand-arrow" + " sidebar-item-expand-arrow-expanded"
          }
        />
      ) : (
        <ExpandMore className="sidebar-item-expand-arrow" />

      );

    }
    else {
      if (Array.isArray(data.subFunctionalities) && data.subFunctionalities.length) {
        expandIcon = (!collapsed && (data.id === itemId)) ? (
          <ExpandLess
            className={
              "sidebar-item-expand-arrow" + " sidebar-item-expand-arrow-expanded"
            }
          />
        ) : (
          <ExpandMore className="sidebar-item-expand-arrow" />
        );
      }

    }
    return expandIcon;

  }

  const handleShowModal = () => {
    setShowModal(!showModal);
  }

  //   useEffect(() => {
  //     AtsActions.getAuthorities().then(res => {

  //       if (res && res.data && res.data.data == null) {
  //         let data = { ...companyData }
  //         // debugger;
  //         let arr = data.userFunctionalities
  //         arr = arr && arr.filter(ele => parseInt(ele.appFuctionalityId) !== 100);
  //         data.userFunctionalities = arr;
  //         setNewCompanyData(data);

  //       } else {
  //         setNewCompanyData(companyData)
  //         localStorage.setItem("userRoleId", res?.data?.data?.roleId)

  //       }
  //     })
  //   }, [])


  // -----------------Announcement----------------------

  // function for handle Notification
  //   React.useEffect(() => {
  //     debugger;
  //     getAllAnnoucement();
  //   }, [pageNo, pageSize]);

  //   const getAllAnnoucement = () => {
  //     let apiEndPoint = "company/announcements";
  //     let payload = {
  //       companyId: localStorage?.getItem("companyId"),
  //       "createdByName": "",
  //       "pageNo": pageNo,
  //       "isActive": true,
  //       "pageSize": pageSize,
  //       "search": "",
  //       siteId: localStorage.getItem('siteId')
  //     };;
  //     try {
  //       userService.post(apiEndPoint, payload).then((res) => {
  //         //debugger;
  //         if (res?.data?.status === 200) {
  //           let temp = res?.data?.data;
  //           setAllAnnouncementList(temp);
  //         } else {
  //         }
  //       })
  //     }
  //     catch (err) {
  //       console.log(err);
  //     }

  //   };
  const handleAnnocement = (event, anchor) => {
    // setAnchorNot(anchorNot ? null : event.currentTarget);
    // event.stopPropagation();
    //setAnchorNot(event.currentTarget);
    setAnchorNot((prev) => {
      return { ...prev, [anchor]: event.currentTarget };
    });
    setAnnouncementOpen((previousOpen) => !previousOpen);
    if (allAnnouncementList?.length > 0) {
      // handleUpdateNotification();
    }
    if (AnnouncementpopOpen) {
      setPageNo(1);
    }
  };

  //   function myFunction(event) {
  //     // event.preventDefault()

  //     let username = document.getElementById('user')
  //     let password = document.getElementById('password')

  //     console.log(md5("cdsipl@@2022"), " md5(password)")
  //     if (username == "" || password == "") {
  //         alert("please fill all data")
  //     } else {
  //         let payload = { "employeeCode": username.value, "password": md5(password.value) }
  //         let tokanc = `Basic ` + btoa(username.value + ":" + password.value)
  //         localStorage.setItem("commontoken", tokanc)
  //             // console.log(tokanc, "tokanc")
  //         console.log(username.value, password.value)

  //         fetch('http://cds.nyggs.com/pnm/signin/v1/common', {
  //             method: 'POST', // or 'PUT'
  //             headers: {
  //                 'Content-Type': 'application/json',

  //             },
  //             body: JSON.stringify(payload),
  //         }).then((res) => {
  //             res.json().then((resItem) => {
  //                 if (resItem.responseCode === 200) {
  //                     localStorage.setItem("tokendata", JSON.stringify(resItem))
  //                     window.open('../index.html', "_self")
  //                     window.postMessage(data, "test post")
  //                 } else {
  //                     console.log(resItem, "resItemresItem")
  //                     alert(resItem.responseDescription)
  //                 }
  //             })

  //         }).catch((err) => {
  //             console.log(err, "errerr")
  //         })
  //     }



  // }

  async function testToken(redirectUrl) {
    let localTokenString = localStorage.getItem("commontoken");
    fetch('http://cds.nyggs.com/pnm/dummy/v1/success-response', {
      method: 'get', // or 'PUT'
      headers: {
        'Content-Type': 'application/json',
        'Authorization': localTokenString
      },
    }).then((res) => {
      let parseData = res.json()

      parseData.then((res) => {

        if (res.responseCode === 200) {

          window.open(`http://cds.nyggs.com/${redirectUrl}`, '_self')
          //  window.postMessage(localTokenString, "test post")
        } else {
        }

      }).catch((err) => {
        // console.log(err, "err")
        // window.open('./Login/Index.html', '_self')
      })

    }).catch((err) => {
      //  window.open('./Login/Index.html', '_self')
    })

  }



  const handleByPass = (redirectUrl) => {

    const userName = 'cds-admin';
    const password = 'cdsipl@@2022';

    let payload = { "employeeCode": userName, "password": md5(password) }
    let tokanc = `Basic ` + btoa(userName + ":" + password)
    localStorage.setItem("commontoken", tokanc)

    fetch('http://cds.nyggs.com/pnm/signin/v1/common', {
      method: 'POST', // or 'PUT'
      headers: {
        'Content-Type': 'application/json',

      },
      body: JSON.stringify(payload),
    }).then((res) => {
      res.json().then((resItem) => {
        if (resItem.responseCode === 200) {
          window.localStorage.setItem("tokendata", JSON.stringify(resItem))
          testToken(redirectUrl);
          // window.open('../index.html', "_self")
          // window.postMessage(data, "test post")
        } else {
          // console.log(resItem, "resItemresItem")
          alert(resItem.responseDescription)
        }
      })


    }).catch((err) => {
      console.log(err, "errerr")
    })

  }

  const handleCloseEventDialog = () => {
    setOpenEvents(false)
  }

  const handlePMSNavigation = () => {
    let token = localStorage.getItem("token")
    let companyToken = companyDataList?.companyToken
    let encodedToken = btoa(companyToken)

    let companyId = localStorage.getItem("companyId")
    // window.open(`http://pramod1.nyggs.com/?token=${token}`, "blank")
    if (companyId == 3) {
      Swal.fire({
        title: 'Please select your network',
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: 'Office',
        denyButtonText: `Personal`,
      }).then((result) => {
        /* Read more about isConfirmed, isDenied below */
        if (result.isConfirmed) {
          // Swal.fire('Saved!', '', 'success')
          window.open(`https://rst-pms.nyggs.com/?token=${token}`, "blank")
        } else if (result.isDenied) {
          // Swal.fire('Changes are not saved', '', 'info')
          window.open(`https://performance.nyggs.com/?token=${token}`, "blank")
        }
      })

    } else if (companyId == 2) {
      Swal.fire({
        title: 'Please select your network',
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: 'Office',
        denyButtonText: `Personal`,
      }).then((result) => {
        /* Read more about isConfirmed, isDenied below */
        if (result.isConfirmed) {
          // Swal.fire('Saved!', '', 'success')
          window.open(`https://taxkale.nyggs.com/?token=${token}`, "blank")
        } else if (result.isDenied) {
          // Swal.fire('Changes are not saved', '', 'info')
          window.open(`https://performance.nyggs.com/?token=${token}`, "blank")
        }
      })

    } else {
      window.open(`https://performance.nyggs.com/?token=${token}`, "blank")
    }
  }

  // console.log('newCompanyData', newCompanyData)

  const handleSearch = useCallback(debounce((event, roleName, roleId, companyData, setFilterDataAdmin, setFilterDataUser) => {
    let Arr1 = [];
    const searchTerm = event.target.value.toLowerCase();

    if (roleName === "Admin" && roleId === "1") {
      if (searchTerm) {
        const filteredData = companyData?.adminFunctionalities?.filter(val => {
          let include = false;
          if (val?.name?.toLowerCase().includes(searchTerm)) {
            Arr1.push(val);
            include = true;
          }
          let inc = val?.subFunctionalities?.forEach(newVal => {
            if (newVal?.name?.toLowerCase().includes(searchTerm)) {
              Arr1.push(newVal);
              include = true;
            }
          });
          return include;
        });
        setFilterDataAdmin(Arr1);
      } else {
        setFilterDataAdmin(companyData?.adminFunctionalities || []);
      }
    } else {
      if (searchTerm) {
        const filteredData = companyData?.userFunctionalities?.filter(val => {
          let include = false;
          if (val?.name?.toLowerCase().includes(searchTerm)) {
            Arr1.push(val);
            include = true;
          }
          let inc = val?.subFunctionalities?.forEach(newVal => {
            if (newVal?.name?.toLowerCase().includes(searchTerm)) {
              Arr1.push(newVal);
              include = true;
            }
          });
          return include;
        });
        setFilterDataUser(Arr1);
      } else {
        setFilterDataUser(companyData?.userFunctionalities || []);
      }
    }
  }, 1000), []); // 300ms debounce delay

  const onSearch = (event) => {
    handleSearch(event, roleName, roleId, companyData, setFilterDataAdmin, setFilterDataUser);
  };

  useEffect(() => {
    if (roleName === "Admin" && roleId === "1") {
      setFilterDataAdmin(companyData?.adminFunctionalities || [])
    } else {
      setFilterDataUser(companyData?.userFunctionalities || [])
    }

  }, [])




  useEffect(() => {
    // if ((selectedTender && selectedTenderStatus === "Approved") || (selectedTender && selectedTenderStatus === "Submitted")) {
    //   setFilterDataAdmin(approvedData)

    // }
    // else {
    //   setFilterDataAdmin(data)

    // }

    if((selectedTender && selectedTenderStatus !== "Draft") ){
      setFilterDataAdmin(approvedData)

    }
    else{
      setFilterDataAdmin(data)

    }


  }, [selectedTender, selectedTenderStatus])


  console.log(filterDataAdmin, "filterDataAdmin")

  return (
    <div className={classes.root}>
      <CssBaseline />
      {/* <PreviewPolicyPdfModal previewName={previewName} pdf={pdf} showModal={showModal} handleShowModal={handleShowModal} /> */}
      <AppBar
        // style={{ backgroundColor: "#314148", width: '100%' }}
        style={{
          // backgroundColor: "rgba(0, 0, 0, 0.87)",
          backgroundColor: "",
          background: require('./newAppBarIcons/headerMain.svg'),
          width: '100%',

        }}
        position="fixed"
        className={clsx(classes.appBar, {
          [classes.appBarShift]: open,
        })}
      >

        <Toolbar style={{
          minHeight: 20,
          backgroundImage: `url("data:image/svg+xml,${navBar}")`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundColor: 'white',
          color: 'black',
          paddingLeft: '29px !important',
        }} >
          {/* <img style={{position:'absolute', width:'100%'}} src={require('../../img/Navbar.svg')} /> */}
          {TOP_NAVIGATION_BAR ? "" : (!open ? <IconButton
            color="inherit"newAppBar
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
            aria-label="Close drawer"
            onClick={handleDrawerClose}
            edge="start"
            className={clsx(classes.menuButton)}
          >
            <ChevronLeft />
          </IconButton>)}
          <img
            // onClick={() => role == 1 ? handleRedirect("/dashBoard") : handleRedirect("/attendance")}
            src={companyData && companyData.headerLogo || require('./newAppBarIcons/nyggs_logo_new1.png')}
            alt='Company logo'
            style={{ height: '3rem', cursor: "", marginTop: '3px' }}
          />


          <div
            style={{ display: "flex", flexGrow: 1, justifyContent: "flex-end" }}
          >
            <div className={classes.sectionMobile}>
              {/* <IconButton
                aria-label="show more"
                aria-controls={mobileMenuId}
                aria-haspopup="true"
                onClick={handleMobileMenuOpen}
                color="inherit"
              >
                <More />
              </IconButton> */}
            </div>
          </div>

          <div className={classes.sectionDesktop} style={{ backgroundColor: "" }}>
            <div
              style={Styles.cntainer}
            >
              {<>



                {(companyProfile && companyProfile.vision && companyProfile.vision.path) && <img onClick={() => {
                  setPreviewName("Mission & Vision")
                  setPdf(companyProfile && companyProfile.vision && companyProfile.vision.path);
                  setShowModal(true)
                }}
                  src={require('./newAppBarIcons/Mission.svg')} style={{ cursor: 'pointer' }} width="33" height="24" />}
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
                }} src={require('./newAppBarIcons/Policy.svg')} style={{ cursor: 'pointer' }} width="45" height="24" />}
              </>}
              {/* <Badge badgeContent={notificationList && notificationList.unreadCount} color="secondary">
                <Notifications sx={{ color: "white", backgroundColor: "white" }} style={Styles.notification} onClick={handleClickNotification} />
              </Badge> */}
              {allAnnouncementList?.data?.length > 0 &&






                <IconButton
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
                  {allAnnouncementList?.data?.length > 0 &&
                    <Badge color="secondary" badgeContent={1} >
                      {/* <img src={announcement} sx={{ width: '25px', height: '25px', color: "white", backgroundColor: "white" }} style={Styles.notification} /> */}
                      {/*<NotificationsIcon sx={{ color: "white", backgroundColor: "white" }} style={styles.notification} onClick={handleClickNotification} /> */}
                    </Badge>}
                </IconButton>
              }
              <StyledMenu
                anchorEl={anchorNot}
                // keepMounted
                // style={{width:418}}
                open={AnnouncementpopOpen}
                onClose={() => setAnnouncementOpen(false)}
                className='profile'

              >
                <Announcement
                  anchorEl={anchorNot}
                  notificationOpen={AnnouncementpopOpen}
                  allAnnouncementList={allAnnouncementList}
                  pageSize={pageSize}
                  setPageSize={setPageSize}
                />
              </StyledMenu>

              {localStorage.getItem('roleId') == 1 &&
                <Cake style={{ ...Styles.notification, marginLeft: '5px' }} onClick={() => { setOpenEvents(true) }} />
              }
              {isNotificationOpen && <div style={{
                ...Styles.angle, ...Styles.angleSecond,
                left: (companyProfile && companyProfile.policy && companyProfile.policy.path) && (companyProfile && companyProfile.vision && companyProfile.vision.path)
                  ? 82 : (companyProfile && companyProfile.policy && companyProfile.policy.path) || (companyProfile && companyProfile.vision && companyProfile.vision.path) ? 50 : 8
              }} />}
              <StyledMenu
                anchorEl={anchorNotification}
                keepMounted
                // style={{width:418}}
                open={isNotificationOpen}
                onClose={handleNotification}
                className='profile'
                sx={{ zIndex: 1, display: AnnouncementpopOpen ? "" : "none" }}
              >
                {/* <NotificationPopUp handleMarkasRead={handleMarkasRead} notificationList={notificationList && notificationList.dataList} /> */}

              </StyledMenu>
              {/* <a href={`mailto:${mail || 'isupport@nyggs.com'}`} style={{ textDecoration: 'none' }}>
                <img src={require('../../img/contact_us_2.png')} alt='contact us' style={{ ...Styles.emailIcon, ...Styles.contactUsIcon }} />
              </a> */}

              {selectedTender &&

                <div className="current-site-name"
                  style={{
                    color: "white",
                    /* margin: 8px 0; */
                    backgroundColor: " rgba(255, 255, 255, 0.1)",
                    display: "inherit",
                    alignItems: "center",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    lineHeight: 1.75,
                    border: " rgba(255, 255, 255, 0.5) solid 1px",
                    /* border-radius: 4px; */
                    padding: " 2px 16px",
                    display: "inline-block",
                  }}
                // onClick={() => {
                //   if ((parseInt(localStorage.getItem('siteLength')) >= 2) && localStorage.getItem("roleId") == 1) {
                //     handleRedirect('/selectSite')
                //   }
                // }}
                >

                  <Typography sx={{ color: "white" }}>
                    Tender: {selectedTenderName ? selectedTenderName.toUpperCase() : ''}
                  </Typography>

                </div>


              }

              <Divider
                style={Styles.dividerHeader}
                orientation="vertical"
                flexItem
              />
              {roleId === '1' && isTrialCompany ? <Tooltip title='Configurations'><IconButton color='inherit' size='medium' href="/registerCompany"><Settings style={{ fontSize: 32 }} /></IconButton></Tooltip> : null}
              {parseInt(localStorage.getItem('userPhotoPath')) === 0
                ? <span style={{ display: 'flex', flexDirection: 'column', }}>
                  <AccountCircle className="ml-auto" onClick={handleClick} style={Styles.userIcon} />
                  {/* <span style={{
                    fontSize: "8px",
                    marginTop: '1px',
                    textAlign: 'center'
                    // transform: "translate(-34px, 25px)",
                    // marginRight: "-29px"

                  }}>{localStorage.getItem("roleName")}</span> */}
                </span>

                : <span style={{ display: 'flex', flexDirection: 'column', }}>
                  {/* <img onClick={handleClick} src={localStorage.getItem('userPhotoPath')} alt='User Pic' style={Styles.profileImg} /> */}
                  {/* <span style={{
                    fontSize: "8px",
                    marginTop: '2px',
                    textAlign: 'center'
                    // transform: "translate(-34px, 25px)",
                    // marginRight: "-29px"

                  }}>{localStorage.getItem("roleName")}</span> */}
                </span>}
              {/* <span style={{
                  fontSize: "8px",
                  transform: "translate(-34px, 25px)",
                  marginRight: "-29px"
              
                }}>{localStorage.getItem("roleName")}</span> */}
              {isMenuOpen && <div style={Styles.angle} />}
              <StyledMenu
                anchorEl={anchorEl}
                keepMounted
                open={isMenuOpen}
                onClose={handleMenuClose}
                className='profile'
              >
                <p style={Styles.p}>{username}</p>
                <span style={Styles.span}>
                  <Divider style={Styles.divider} orientation="vertical" flexItem />
                </span>
                <MenuItem onClick={() => window.open('/userprofile', '_self')}>
                  <AccountCircle style={Styles.profile} /><span style={Styles.menuItem}>Profile</span>
                </MenuItem>
                {/* {roles && Array.isArray(roles) && roles.length >= 2 &&
                 <MenuItem onClick={() => handleRedirect('/selectrole')}>
                 <SupervisedUserCircle style={Styles.profile} /><span style={Styles.menuItem}>Switch User</span>
               </MenuItem>
                } */}
                <MenuItem onClick={logout}>
                  {/* <ExitToAppIcon style={Styles.logout} /> */}
                  <span style={Styles.menuItem}>Logout</span>
                </MenuItem>


              </StyledMenu>
            </div>
          </div>
        </Toolbar>



        <HorizontalNavbar filterDataAdmin={filterDataAdmin} selectedTender={selectedTender} approvedData={approvedData} selectedTenderStatus={selectedTenderStatus} />



        {/* {TOP_NAVIGATION_BAR && <HorizontalNavbar
          filterDataAdmin={filterDataAdmin}
          filterDataUser={filterDataUser}
          roleName={roleName}
          roleId={roleId}
          companyDataList={companyDataList}
          companyProfile={companyProfile}
          setPreviewName={setPreviewName}
          setPdf={setPdf}
          setShowModal={setShowModal}
          messPermissions={messPermissions}
          ANNOUNCEMENTS={ANNOUNCEMENTS}
          SHOW_PMS_OPTION={SHOW_PMS_OPTION}
        />} */}
      </AppBar>
      {/* <Footer style={{ backgroundColor: TableHeaderColor.backgroundColor }} /> */}


      {!TOP_NAVIGATION_BAR && <Drawer
        variant="permanent"
        className={"mainMenu " + clsx(classes.drawer, {
          [classes.drawerOpen]: open,
          [classes.drawerClose]: !open,
        })}
        classes={{
          paper: clsx({
            [classes.drawerOpen]: open,
            [classes.drawerClose]: !open,
          }),
        }}
        // style={{ top: '63px', height: '91%', backgroundColor: (companyData && companyData.colourTheme && companyData.colourTheme[0].colourCode) || "#3f79b5", paddingBottom: '20px' }}
        open={open}
      >

        <List
          style={{ overflowY: 'auto', height: '97%', backgroundColor: Styles.backgroundColor, paddingBottom: '20px', marginTop: 51 }}
          component="nav"
          className='sideBar'
        >

          {open && <ListItem button style={{ backgroundColor: "white" }} >

            <TextField
              type='text'
              fullWidth
              className='siteContent'
              variant='outlined'
              margin='dense'
              placeholder="Search..."

              style={{ marginBottom: 10 }}
              onChange={e => onSearch(e)}
              required
              inputProps={{ maxLength: 50 }}
            //   InputProps={{
            //     style: AutocompleteStyle.textField
            //   }}
            //   InputLabelProps={{
            //     style: AutocompleteStyle.InputLabelProps
            //   }}

            />

          </ListItem>}

          {roleName === "Admin" && roleId === "1" ? (
            <>

              {companyData && companyData.m && companyData.m.length > 0 && companyData.m.map((item) => (
                <>
                  {item.mId == 3 && <ListItem
                    button
                    onClick={() => {
                      // testToken('store',item.b)
                      window.open(`${item.b}`, '_self')
                    }} >
                    <ViewSidebar title={'Store'} primary={'Store'}
                      img={{
                        src: require("./newAppBarIcons/OrgPeople.svg"), alt: 'nkc-logo',
                        style: { height: '20px', width: '20px' }
                      }}
                    />
                  </ListItem>}
                  {item.mId == 1 && <ListItem
                    button
                    onClick={() => {
                      // testToken('pnm',item.b)
                      window.open(`${item.b}`, '_self')
                    }} >
                    <SideBar title={'PnM'} primary={'PnM'}
                      img={{
                        src: require("./newAppBarIcons/employee360.png"), alt: 'nkc-logo',
                        style: { height: '20px', width: '20px' }
                      }}
                    />
                  </ListItem>}
                </>

              ))

              }
              {parseInt(localStorage.getItem('companyId')) === 2 && <>
                <ListItem button onClick={(e) => toggleCollapse(e, 199)}>
                  <SideBar title={'Adv Dashboard'} primary={'Adv Dashboard'}
                    img={{
                      src: require("./newAppBarIcons/AdvDashboard.svg"), alt: 'payroll icon',
                      style: { width: '1.3em', height: '1.1em' }
                    }}
                  />
                  {getExpandIcon([{ 'id': 199 }], true)}
                </ListItem>
                <Collapse in={(!collapsed && (itemId === 199))} timeout="auto" unmountOnExit >
                  <ListItem
                    //  key={}
                    style={{
                      backgroundColor: location.pathname === '/organizationDashboard' ? '#1492E6' : ''
                    }}
                    selected={location.pathname === '/organizationDashboard'}
                    button
                    onClick={() => {
                      handleRedirect('/organizationDashboard')
                      localStorage.setItem('barId', 199);
                      localStorage.setItem('subItemId', 200);
                    }} >
                    <SideBar title={'Org People'} primary={'Org People'}
                      img={{
                        src: require("./newAppBarIcons/OrgPeople.svg"), alt: 'nkc-logo',
                        style: { height: '20px', width: '20px' }
                      }}
                    />
                  </ListItem>
                  <ListItem
                    //  key={}
                    style={{
                      backgroundColor: location.pathname === '/employee360Dashboard' ? '#1492E6' : ''
                    }}
                    selected={location.pathname === '/employee360Dashboard'}
                    button
                    onClick={() => {
                      handleRedirect('/employee360Dashboard')
                      localStorage.setItem('barId', 199);
                      localStorage.setItem('subItemId', 201);
                    }} >
                    <SideBar title={'Employee 360'} primary={'Employee 360'}
                      img={{
                        src: require("./newAppBarIcons/employee360.png"), alt: 'nkc-logo',
                        style: { height: '20px', width: '20px' }
                      }}
                    />
                  </ListItem>
                </Collapse>
              </>
              }
              {filterDataAdmin && Array.isArray(filterDataAdmin) && filterDataAdmin?.map((data, index) => (
                <>


                  {!data.subFunctionalities ?



                    <ListItem
                      key={data.id}
                      style={{
                        backgroundColor: ((data.id === subItemId) || (data.pageUrl === location.pathname)) && (companyData && companyData.colourTheme && companyData.colourTheme[1].colourCode),

                      }}
                      selected={(data.id === subItemId) || data.pageUrl === location.pathname}
                      button
                      onClick={() => {
                        if (data.pageUrl === '/tnc') {
                          setPreviewName("General Service Rules & Regulations")
                          setPdf(companyProfile && companyProfile.termsAndConditionsId && companyProfile.termsAndConditionsId.path);
                          setShowModal(true);

                        }
                        else {
                          if (data?.appFuctionalityId == 148 || data?.appFuctionalityId == 149) {
                            handlePMSNavigation()
                          } else {
                            handleRedirect(data.pageUrl)
                          }

                          localStorage.setItem('barId', data.id);
                          localStorage.setItem('subItemId', data.id);

                        }

                      }} >
                      <SideBar title={data.name} primary={data.name}
                        img={{
                          src: data.icon || require("./newAppBarIcons/Dashboard 2.png"), alt: 'nkc-logo',
                          style: { height: '20px', width: '20px' }
                        }}
                      />
                    </ListItem>
                    :



                    <>
                      <ListItem button onClick={(e) => toggleCollapse(e, data.id)}>
                        <SideBar title={data.name} primary={data.name}
                          img={{
                            src: data.icon || require("./newAppBarIcons/attendance.png"), alt: 'payroll icon',
                            style: { width: '20px', height: '20px' }
                          }}
                        />
                        {getExpandIcon(data, false)}
                      </ListItem>
                      {data.subFunctionalities && <Collapse in={(!collapsed && data.id === itemId)} timeout="auto" unmountOnExit >
                        <>
                          {data.subFunctionalities && data.subFunctionalities.map((item) => (


                            <>
                              {item.pageUrl === '/empAdvancePermissions' ?
                                <>{advancePermissions === false ? "" :


                                  <List style={{
                                    // paddingLeft:open ? 25 :0,
                                    backgroundColor: ((item.id === subItemId) || (item.pageUrl === location.pathname)) ? (companyData && companyData.colourTheme && companyData.colourTheme[1].colourCode) : lightenColor(localStorage.getItem("headerColor"), 20)
                                  }}
                                    component="div"
                                    disablePadding>
                                    <ListItem
                                      selected={((item.id === subItemId) || (item.pageUrl === location.pathname))}
                                      button
                                      style={{ paddingLeft: open ? 40 : 16, }}
                                      onClick={() => {
                                        handleRedirect(item.pageUrl);
                                        setHandlePath(item.pageUrl);
                                        setCollapsed(false);
                                        setIsActiveLink(true);
                                        localStorage.setItem('barId', item.parentId);
                                        localStorage.setItem('subItemId', item.id)
                                      }}
                                    // style={{ display: item.pageUrl === 'siteRequirement' && showAtsRequisition && showAtsRequisition[0]  ? false : true}}
                                    >
                                      <SideBar title={item.name} primary={item.name}
                                        img={{
                                          src: item.icon || require("./newAppBarIcons/daily_att_icon.png"), alt: 'Daily Attendance icon',
                                          style: { height: '20px', width: '20px', }
                                        }}
                                      />
                                    </ListItem>
                                  </List>} </>
                                :

                                (


                                  (item.id != 1846 && ((item?.appFuctionalityId == 151 && localStorage.getItem('empTypeId') == 'null') || item?.appFuctionalityId != 151)) ?

                                    <List style={{
                                      // paddingLeft:open ? 25 :0,
                                      backgroundColor: ((item.id === subItemId) || (item.pageUrl === location.pathname)) ? (companyData && companyData.colourTheme && companyData.colourTheme[1].colourCode) : lightenColor(localStorage.getItem("headerColor"), 20)
                                    }}
                                      component="div"
                                      disablePadding>
                                      {item.pageUrl === '/siteRequirement' && showAtsRequisition && showAtsRequisition[0] ? null : <ListItem
                                        selected={((item.id === subItemId) || (item.pageUrl === location.pathname))}
                                        button
                                        style={{ paddingLeft: open ? 40 : 16, }}
                                        onClick={() => {
                                          handleRedirect(item.pageUrl);
                                          setHandlePath(item.pageUrl);
                                          setCollapsed(false);
                                          setIsActiveLink(true);
                                          localStorage.setItem('barId', item.parentId);
                                          localStorage.setItem('subItemId', item.id)
                                        }}
                                      //  style={{ display: item.pageUrl === '/siteRequirement' && showAtsRequisition && showAtsRequisition[0]  ? false : true}}
                                      >
                                        <SideBar title={item.name} primary={item.name}
                                          img={{
                                            src: item.icon || require("./newAppBarIcons/daily_att_icon.png"), alt: 'Daily Attendance icon',
                                            style: { height: '20px', width: '20px', }
                                          }}
                                        />
                                      </ListItem>}

                                    </List> :

                                    (
                                      (isHr == true && item?.appFuctionalityId != 151) &&

                                      <List style={{
                                        // paddingLeft:open ? 25 :0,
                                        backgroundColor: ((item.id === subItemId) || (item.pageUrl === location.pathname)) ? (companyData && companyData.colourTheme && companyData.colourTheme[1].colourCode) : lightenColor(localStorage.getItem("headerColor"), 20)
                                      }}
                                        component="div"
                                        disablePadding>
                                        {item.pageUrl === '/siteRequirement' && showAtsRequisition && showAtsRequisition[0] ? null : <ListItem
                                          selected={((item.id === subItemId) || (item.pageUrl === location.pathname))}
                                          button
                                          style={{ paddingLeft: open ? 40 : 16, }}
                                          onClick={() => {
                                            handleRedirect(item.pageUrl);
                                            setHandlePath(item.pageUrl);
                                            setCollapsed(false);
                                            setIsActiveLink(true);
                                            localStorage.setItem('barId', item.parentId);
                                            localStorage.setItem('subItemId', item.id)
                                          }}
                                        //  style={{ display: item.pageUrl === '/siteRequirement' && showAtsRequisition && showAtsRequisition[0]  ? false : true}}
                                        >
                                          <SideBar title={item.name} primary={item.name}
                                            img={{
                                              src: item.icon || require("./newAppBarIcons/daily_att_icon.png"), alt: 'Daily Attendance icon',
                                              style: { height: '20px', width: '20px', }
                                            }}
                                          />
                                        </ListItem>}

                                      </List>


                                    )

                                )
                              }


                            </>
                          ))}
                        </>
                      </Collapse>}
                    </>
                  }
                  <>
                  </>
                </>


              ))}
              {parseInt(localStorage.getItem('siteLength')) >= 2 && (
                <ListItem selected={'/selectSite' === location.pathname} button onClick={() => handleRedirect('/selectSite')}>
                  <SideBar title='Switch Site' primary='Switch Site'
                    img={{
                      src: require("./newAppBarIcons/Switch_site.png"), alt: 'Switch site icon',
                      style: { width: '20px' }
                    }}
                  />
                </ListItem>
              )}

            </>
          ) : (
            <>
              {companyData && companyData.m && companyData.m.length > 0 && companyData.m.map((item) => (
                <>
                  {item.mId == 3 && <ListItem
                    button
                    onClick={() => {
                      // testToken('store',item.b)
                      window.open(`${item.b}`, '_self')
                    }} >
                    <SideBar title={'Store'} primary={'Store'} transform='translate(1px, 2px)'
                      img={{
                        src: require("./newAppBarIcons/Org_icon.png"), alt: 'nkc-logo',
                        style: { height: '20px', width: '20px' }
                      }}
                    />
                  </ListItem>}
                  {item.mId == 1 && <ListItem
                    button
                    onClick={() => {
                      // testToken('pnm',item.b)
                      window.open(`${item.b}`, '_self')
                    }} >
                    <SideBar title={'PnM'} primary={'PnM'} transform='translate(1px, 2px)'
                      img={{
                        src: require("./newAppBarIcons/employee360.png"), alt: 'nkc-logo',
                        style: { height: '20px', width: '20px' }
                      }}
                    />
                  </ListItem>}
                </>

              ))

              }
              {filterDataUser && Array.isArray(filterDataUser) && filterDataUser.map((data, index) => (
                <>

                  {!data.subFunctionalities ?
                    <ListItem
                      key={data.id}
                      style={{
                        backgroundColor: ((data.id === subItemId) || (data.pageUrl === location.pathname)) && (companyData && companyData.colourTheme && companyData.colourTheme[1].colourCode)
                      }}
                      selected={(data.id === subItemId) || data.pageUrl === location.pathname}
                      button
                      onClick={() => {
                        if (data.pageUrl === '/tnc') {
                          setPreviewName("General Service Rules & Regulations");
                          setPdf(companyProfile && companyProfile.termsAndConditionsId && companyProfile.termsAndConditionsId.path);
                          setShowModal(true);

                        }
                        else {
                          if (data?.appFuctionalityId == 148 || data?.appFuctionalityId == 149) {
                            handlePMSNavigation()
                          } else {
                            handleRedirect(data.pageUrl)
                          }

                          localStorage.setItem('barId', data.id);
                          localStorage.setItem('subItemId', data.id);
                        }
                      }} >
                      <SideBar title={data.name} primary={data.name} transform='translate(1px, 2px)'
                        img={{
                          src: data.icon || require("./newAppBarIcons/Dashboard 2.png"), alt: 'nkc-logo',
                          style: { height: '20px', width: '20px' }
                        }}
                      />
                    </ListItem>
                    :
                    <>
                      <ListItem button onClick={(e) => toggleCollapse(e, data.id)}>
                        <SideBar title={data.name} primary={data.name}
                          img={{
                            src: data.icon || require("./newAppBarIcons/attendance.png"), alt: 'payroll icon',
                            style: { height: '20px', width: '20px' }
                          }}
                        />
                        {getExpandIcon(data, false)}
                      </ListItem>
                      {data.subFunctionalities && <Collapse in={(!collapsed && data.id === itemId)} timeout="auto" unmountOnExit >
                        <>
                          {data.subFunctionalities && data.subFunctionalities.map((item) => (
                            <List style={{
                              backgroundColor: ((item.id === subItemId) || (item.pageUrl === location.pathname)) ? (companyData && companyData.colourTheme && companyData.colourTheme[1].colourCode) : lightenColor(localStorage.getItem("headerColor"), 20)

                              // backgroundColor: ((item.id === subItemId) || (item.pageUrl === location.pathname)) && (companyData && companyData.colourTheme && companyData.colourTheme[1].colourCode)
                            }}
                              component="div"
                              disablePadding>
                              <ListItem
                                style={{ paddingLeft: open ? 40 : 16, }}
                                selected={((item.id === subItemId) || (item.pageUrl === location.pathname))}
                                button
                                onClick={() => {
                                  handleRedirect(item.pageUrl);
                                  setHandlePath(item.pageUrl);
                                  setCollapsed(false);
                                  setIsActiveLink(true);
                                  localStorage.setItem('barId', item.parentId);
                                  localStorage.setItem('subItemId', item.id)
                                }} >
                                <SideBar title={item.name} primary={item.name}
                                  img={{
                                    src: item.icon || require("./newAppBarIcons/daily_att_icon.png"), alt: 'Daily Attendance icon',
                                    style: { height: '20px', width: '20px' }
                                  }}
                                />
                              </ListItem>
                            </List>

                          ))}
                        </>
                      </Collapse>}
                    </>
                  }
                  <>
                  </>
                </>


              ))}
            </>
          )}
          {localStorage.getItem('roleId') == 2 && messPermissions == true && (
            <ListItem selected={'/messlist' === location.pathname} button onClick={() => handleRedirect('/messlist')}>
              <SideBar title='Mess List' primary='Mess List'
                img={{
                  src: "https://stagingnyggs.s3.ap-south-1.amazonaws.com/Mess%20List_1680611259088.png", alt: 'Mess List icon',
                  style: { width: '20px' }
                }}
              />
            </ListItem>
          )}
          {/* {roles && roles.length >= 2 && (
            <ListItem selected={'/selectrole' === location.pathname} button onClick={() => handleRedirect('/selectrole')} >
              <SideBar title='Switch User' primary='Switch User'
                img={{
                  src: require("./newAppBarIcons/Switch_site.png"), alt: 'Switch user icon',
                  style: { height: '20px', width: '20px' }
                }}
              />
            </ListItem>
          )} */}
          {ANNOUNCEMENTS && localStorage.getItem('roleId') == 1 && localStorage.getItem("roleName") == "Admin" && <ListItem selected={'/announcementListing' === location.pathname} button onClick={() => window.open("/announcementListing", "_self")} >
            <SideBar title='Announcements' primary='Announcements'
              img={{
                // src: Announcement_Icon, alt: 'Announcement',
                style: { height: '20px', width: '20px' }
              }}
            />
          </ListItem>}
          {SHOW_PMS_OPTION && <ListItem selected={'/selectrole' === location.pathname} button onClick={() => handlePMSNavigation()} >
            <SideBar title='PMS' primary='PMS'
              img={{
                // src: PMS_Icon, alt: 'PMS icon',
                style: { height: '20px', width: '20px' }
              }}
            />
          </ListItem>}
        </List>


        <Divider />
      </Drawer>}
      {/* <EventDialog
        openEvents={openEvents}
        handleCloseEventDialog={handleCloseEventDialog}
      /> */}

      <Box sx={{ flexGrow: 1, marginY: '40px', padding: '20px' }} onClick={() => dispatch(setAuthData({ ...authData, open: false }))}>
        {children}
      </Box>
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
