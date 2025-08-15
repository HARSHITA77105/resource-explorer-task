import { fade, makeStyles } from '@material-ui/core/styles';

export const styles = {
  userIcon: {
    cursor: 'pointer',
    height: '1.5em',
    width: '1.5em',
    color:'#fff'
  },
  angle: {
    position: 'absolute',
    width: 0,
    height: 0,
    borderLeft: '12px solid transparent',
    borderRight: '12px solid transparent',
    borderBottom: '12px solid #FFF',
    // nipha
    // borderBottom: '12px solid #ED3237',
    top: 37,
    right: 8
  },
  p: {
    padding: '6px 16px',
    margin: 0,
    wordWrap: 'break-word',
    display: 'block',
    minWidth: 180,
    maxWidth: 200,
    outline: 'none'
  },
  p1: {
    padding: '6px 16px',
    margin: 0,
    wordWrap: 'break-word',
    display: 'block',
    minWidth: 277,
    outline: 'none'
  },
  span: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    padding: '0px 10px'
  },
  divider: {
    backgroundColor: '#eae3e3',
    width: '100%',
    height: 1,
    marginBottom: 5
  },
  profile: {
    height: '0.8em',
    width: '0.8em',
    marginRight: 20,
    transform: 'translate(0px, -1px)',
    color: '#757575',
  },
  logout: {
    width: '0.8em',
    transform: 'translate(0px, -1px)',
    marginRight: 20,
    color: '#757575'
    // for NIPHA
    // color: '#fff'
  },
  profileImg: {
    width: '2.2rem',
    height: '2.2rem',
    borderRadius: '1.1rem',
    marginRight: 5,
    cursor: 'pointer',
    lineHeight: '1.1rem'
  },
  menuItem: {
    fontSize: 14,
    color: '#222',
    // for Nipha
    // color: '#fff'
  },
  notification: {
    height: '2rem',
    width: '2rem',
    cursor: 'pointer',
    position: 'relative',
    color:"white"
  },
  emailIcon: {
    height: '2rem',
    width: '4rem',
    cursor: 'pointer',
    color: '#fff',
    display: 'flex',
    // for Nipha
    // color: '#707070'
  },
  angleSecond: {
    left: 8,
    top: 37,
  },
  footer: {
    position: 'fixed',
    left: 0,
    bottom: 0,
    width: '100%',
    zIndex: '9999',
    color: '#fff',
    background: '#3271B2',
    textAlign: 'center',
    padding: '5px 10px',
    fontSize: 10,
    boxShadow: 'rgb(0 0 0 / 20%) 0px 2px 4px -1px, rgb(0 0 0 / 14%) 0px 4px 5px 0px, rgb(0 0 0 / 12%) 0px 1px 10px 0px, 0px 1px 6px 4px rgb(0 0 0 / 30%)'
  },
  contactUsIcon: {
    height: '1.8rem',
    width: '1.5rem',
    margin: 'auto 15px'
  },
  dividerHeader: {
    margin: '0 20px',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',

    //  margin: '9px 19px 9px',
    //  backgroundColor: 'black',
    // marginTop: 12,
    // transform: 'translate(0px, 2px)'
  },
  cntainer: {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    position: 'relative',
    height: '2.2rem'
  },
  notificationText: {
    fontSize: '18px',
    margin: '6px',
    marginLeft: '13px',
    fontWeight: 'bold'
  },
  mark: {
    fontSize: '13px',
    marginTop: '12px',
    color: '#87ceeb',
    cursor:'pointer'
  },
  msgCont: {
    display: "flex",
    cursor:'pointer',
    paddingLeft:'5px'
  },
  accountIcon: {
    width: 50,
    height: 44,
    color: "#808080"
  },
  time: {
    fontSize: 9,
    color: "#808080"
  },
  moreIcon: {
    color: "#808080",
    margin: 6
  },
  pNotification: {
    padding: '11px 8px'
  }
}

const drawerWidth = 255;

export const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
  },
  appBarShift: {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  menuButton: {
    marginRight: 36,
  },
  hide: {
    display: 'none',
  },
  drawer: {
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
  },
  drawerOpen: {
    width: drawerWidth,
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  drawerClose: {
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: '60px',
    [theme.breakpoints.up('sm')]: {
      width: '60px',
    },
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
  },
  content: {
    flexGrow: 1,
    padding: theme.spacing(3),
  },
  search: {
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: fade(theme.palette.common.white, 0.15),
    '&:hover': {
      backgroundColor: fade(theme.palette.common.white, 0.25),
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      marginLeft: theme.spacing(3),
      width: 'auto',
    },
  },
  searchIcon: {
    width: theme.spacing(7),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputRoot: {
    color: 'inherit',
  },
  inputInput: {
    padding: theme.spacing(1, 1, 1, 7),
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: 200,
    },
  },
  sectionDesktop: {
    display: 'none',
    [theme.breakpoints.up('md')]: {
      display: 'flex',
    },
  },
  sectionMobile: {
    display: 'flex',
    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },
}));