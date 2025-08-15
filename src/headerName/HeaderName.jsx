// Header.js or any component
import React from 'react';
import { useProject } from '../context/ProjectContext';

const HeaderName = () => {
  // const { tenderSelected } = useProject();


  const storedTenderDetails = JSON.parse(localStorage.getItem('tenderDetails'));

  const tenderSelected = storedTenderDetails?.name
  console.log(storedTenderDetails, "TENDEEEEEEEEEEEEEER")

  return (
    <div>
      <p style={{
        display: 'block', textAlign: 'center', fontSize: '14px',
        color: '#888',
        margin: 0,
        fontFamily: 'Inter'
      }}>Project Name</p>
      <h4 style={{
        textAlign: 'center', fontSize: '18px',
        fontWeight: '600',
        color: '#333',
        margin: 0,
        marginTop: '4px',
        fontFamily: 'Inter'
      }}>{tenderSelected}</h4>
    </div>
  );
};

export default HeaderName;
