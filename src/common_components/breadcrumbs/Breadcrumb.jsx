// import React, { useEffect } from "react";
// import "./Breadcrumbs.css";
// import { Styles } from "../../constant/GenericStyles";
// import { makeStyles } from "@mui/styles";

// // const useStyles = makeStyles({
// //   breadcrumbs: {
// //     border: `1px solid ${Styles.BackgroundColor}`,
// //     borderRadius: '0.3rem',
// //     display: 'inline-flex',
// //     overflow: 'hidden',
// //   },
// //   breadcrumbsItem: {
// //     background: '#fff',
// //     color: '#333',
// //     outline: 'none',
// //     padding: '0.75em 0.75em 0.75em 1.25em',
// //     position: 'relative',
// //     textDecoration: 'none',
// //     transition: 'background 0.2s linear',
// //     '&:hover': {
// //       background: '#edf1f5',
// //       '&::after': {
// //         background: '#edf1f5',
// //       },
// //     },
// //     '&:focus': {
// //       background: Styles.BackgroundColor,
// //       color: '#fff',
// //       '&::after': {
// //         background: Styles.BackgroundColor,
// //       },
// //     },
// //     '&.is-active:focus': {
// //       background: Styles.BackgroundColor,
// //       color: '#fff',
// //     },
// //     '&::after, &::before': {
// //       background: 'white',
// //       bottom: 0,
// //       clipPath: 'polygon(50% 50%, -50% -50%, 0 100%)',
// //       content: '""',
// //       left: '100%',
// //       position: 'absolute',
// //       top: 0,
// //       transition: 'background 0.2s linear',
// //       width: '1em',
// //       zIndex: 1,
// //     },
// //     '&::before': {
// //       background: Styles.BackgroundColor,
// //       marginLeft: '1px',
// //     },
// //     '&:last-child': {
// //       borderRight: 'none',
// //     },
// //     '&.is-active': {
// //       background: Styles.BackgroundColor,
// //       color: '#fff',
// //       '&::after': {
// //         background: Styles.BackgroundColor,
// //       },
// //     },
// //   },
// // });

// const Breadcrumb = () => {
//   // const classes = useStyles();
//   useEffect(() => {
//     document.documentElement.style.setProperty('--background-color', Styles.BackgroundColor);
//   },[])
//   return (
//     <nav
//       class='breadcrumbs'
//     >
//       <a href="#home" class="breadcrumbs__item">
//         Home
//       </a>
//       <a href="#shop" class="breadcrumbs__item ">
//         Shop
//       </a>
//       <a href="#cart" class="breadcrumbs__item">
//         Cart
//       </a>
//       <a href="#checkout" class="breadcrumbs__item ">
//         Checkout
//       </a>
//     </nav>
//   );
// };

// export default Breadcrumb;

import React, { useState, useEffect } from 'react';
import { Styles } from '../../constant/GenericStyles';
import "./Breadcrumbs.css"
import { useNavigate } from 'react-router-dom';

const Breadcrumb = ({activeLink,setActiveLink}) => {
const navigate = useNavigate()
  useEffect(() => {
    document.documentElement.style.setProperty('--background-color', Styles.BackgroundColor);
  },[]);

  const handleBreadcrumbClick = (link) => {
    setActiveLink(link);
    navigate(`/bid/${link}`)
    localStorage.setItem('sectionactive',JSON.stringify(link))
  };

  return (
    <nav class='breadcrumbs'>
      <a 
        // href="#projectname" 
        class={`breadcrumbs__item ${activeLink === 'projectname' ? 'is-active' : ''}`}
        onClick={() => handleBreadcrumbClick('projectname')}
      >
        Project Name
      </a>
      <a 
        // href="#feasibility" 
        class={`breadcrumbs__item ${activeLink === 'feasibility' ? 'is-active' : ''}`}
        onClick={() => handleBreadcrumbClick('feasibility')}
      >
        Feasibility
      </a>
      <a 
        // href="#capture" 
        class={`breadcrumbs__item ${activeLink === 'capture' ? 'is-active' : ''}`}
        onClick={() => handleBreadcrumbClick('capture')}
      >
        Capture
      </a>
      <a 
        // href="#boq" 
        class={`breadcrumbs__item ${activeLink === 'boq' ? 'is-active' : ''}`}
        onClick={() => handleBreadcrumbClick('boq')}
      >
        BOQ List
      </a>
      <a 
        // href="#checklist" 
        class={`breadcrumbs__item ${activeLink === 'checklist' ? 'is-active' : ''}`}
        onClick={() => handleBreadcrumbClick('checklist')}
      >
        CheckList
      </a>
      <a 
        // href="#document" 
        class={`breadcrumbs__item ${activeLink === 'document' ? 'is-active' : ''}`}
        onClick={() => handleBreadcrumbClick('document')}
      >
        Document
      </a>
    </nav>
  );
};

export default Breadcrumb;
