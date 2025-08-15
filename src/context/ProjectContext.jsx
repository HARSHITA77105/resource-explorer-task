// ProjectContext.js
import React, { createContext, useContext, useState } from 'react';

const ProjectContext = createContext();

export const ProjectProvider = ({ children }) => {



  const [projectName, setProjectName] = useState("Default Project");

    const storedTenderDetails = JSON.parse(localStorage.getItem('tenderDetails'));

    const tenderSelected = storedTenderDetails?.tenderName

    console.log(tenderSelected,"tenderSelectedDDDDD")



  return (
    <ProjectContext.Provider
    //  value={{ projectName, setProjectName }}
    value={{tenderSelected}}
     
     >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => useContext(ProjectContext);
