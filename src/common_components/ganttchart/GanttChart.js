// import './style.css'
import '../../pages/BidManagement/planning/style.css'
import React, { useEffect, useState } from 'react'
import { ViewMode, Gantt } from "gantt-task-react";
import "gantt-task-react/dist/index.css";
// import { Box } from '@material-ui/core';
import { Box } from '@mui/material';


const moment = require('moment-timezone');

const GanttChart = ({tasks, setTasks, syncScroll}) => {

    console.log(tasks,"HARSHITA")


  // const [tasks, setTasks] = React.useState(allTasks.map((task) => ({
  //   ...task,
  //   id:(task.id).toString(),
  //   name: `\n(${task.name}) \n${task?.taskName}`,
  //   // name: task.name,
  //   start:  new Date(moment(task.start)
  //   .tz("Asia/Kolkata")
  //       .format('ddd MMM DD YYYY HH:mm:ss [GMT]Z (z)')),
  //     end: new Date(moment(task.end)
  //       .tz("Asia/Kolkata")
  //       .format('ddd MMM DD YYYY HH:mm:ss [GMT]Z (z)')),
  //       // progress:40,
  //     //  styles: {
  //     //     "progressColor": "red",
  //     //     "progressSelectedColor": "blue"
  //     // }
  //   })));

  const [view, setView] = useState(ViewMode.Month);

  let columnWidth = 30;
  if (view === ViewMode.Month) {
    columnWidth = 60;
  }
  else if (view === ViewMode.Year) {
    columnWidth = 300;
  } else if (view === ViewMode.Week) {
    columnWidth = 40;
  }
  const handleExpanderClick = (task) => {
    setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
    console.log("On expander click Id:" + task.id);
  };
  
  // const CustomTooltip = () => {
  //   return (
  //     <>hiiiii</>
  //   )
  // }

  return (
    <Box
      id='gantChart'
      style={{ maxHeight: '715px', overflowY: 'scroll', overflowX: 'scroll', paddingBottom: 0 }}
      // onScroll={() => syncScroll("gantChart", "collapsibleTable")}
    >
      <Gantt
        tasks={tasks}
        headerHeight={50}
        viewMode={view}
        // ganttHeight={400}
        // onDateChange={handleTaskChange}
        // onDelete={handleTaskDelete}
        // onProgressChange={handleProgressChange}
        // onDoubleClick={handleDblClick}
        // onSelect={handleSelect}
        onExpanderClick={handleExpanderClick}
        // listCellWidth={''}
        // columnWidth={columnWidth}
        // listCellWidth={150}  // Set the width of the list cells
        columnWidth={100}    // Set the width of the columns
        // rowHeight={45}
        rowHeight={70}
        fontSize={12}
        barBackgroundColor={"#B6D0E2"}
        preStepsCount={0}
        // arrowColor="#191970"
        // tooltipContent={() => CustomTooltip()} //this should return a function
      />
    </Box>
  );
}

export default GanttChart


// export function initTasks() {
//     const currentDate = new Date();
//     // const formattedDate = moment(inputDate)
//     // .tz("Asia/Kolkata")
//     // .format('ddd MMM DD YYYY HH:mm:ss [GMT]Z (z)');

//     const tasks=[
//       {
//           "id": "RSTB project",
//           "name": "RSTB project",
//           "type": "project",
//           "start": "2024-05-29T18:30:00.000+00:00",
//           "end": "2024-10-29T18:30:00.000+00:00",
//           "progress": 0.0,
//           "displayOrder": 1,
//           "styles": {
//               "progressColor": "#ffbb54",
//               "progressSelectedColor": "#ff9e0d"
//           }
//       },
//       {
//           "id": "1301",
//           "code": "53.1.1",
//           "name": "PChROL.a",
//           "type": "task",
//           "start": "2024-06-30T18:30:00.000+00:00",
//           "end": "2024-09-09T18:30:00.000+00:00",
//           "progress": 25.0,
//           "displayOrder": 2,
//           "dependencies": [],
//           "project": "RSTB project"
//       },
//       {
//           "id": "1303",
//           "code": "50.3.1",
//           "name": "QWELP.a",
//           "type": "task",
//           "start": "2024-07-10T18:30:00.000+00:00",
//           "end": "2024-09-19T18:30:00.000+00:00",
//           "progress": 25.0,
//           "displayOrder": 3,
//           "dependencies": [
//               "1301"
//           ],
//           "project": "RSTB project"
//       },
//       {
//           "id": "1304",
//           "code": "50.5.1",
//           "name": "QWEWALLa",
//           "type": "task",
//           "start": "2024-07-10T18:30:00.000+00:00",
//           "end": "2024-08-14T18:30:00.000+00:00",
//           "progress": 25.0,
//           "displayOrder": 4,
//           "dependencies": [
//               "1301"
//           ],
//           "project": "RSTB project"
//       },
//       {
//           "id": "1305",
//           "code": "50.6.1",
//           "name": "QWEFACIALBC.a",
//           "type": "task",
//           "start": "2024-07-10T18:30:00.000+00:00",
//           "end": "2024-09-24T18:30:00.000+00:00",
//           "progress": 25.0,
//           "displayOrder": 5,
//           "dependencies": [
//               "1301"
//           ],
//           "project": "RSTB project"
//       },
//       {
//           "id": "1307",
//           "code": "50.9.1",
//           "name": "QWECOPING.a",
//           "type": "task",
//           "start": "2024-07-15T18:30:00.000+00:00",
//           "end": "2024-09-24T18:30:00.000+00:00",
//           "progress": 25.0,
//           "displayOrder": 6,
//           "dependencies": [
//               "1304"
//           ],
//           "project": "RSTB project"
//       }
//   ]
//     return  tasks.map((task) => ({
//         ...task,
//         id:(task.id).toString(),
//         start:  new Date(moment(task.start)
//         .tz("Asia/Kolkata")
//         .format('ddd MMM DD YYYY HH:mm:ss [GMT]Z (z)')),
//         end:  new Date(moment(task.end)
//         .tz("Asia/Kolkata")
//         .format('ddd MMM DD YYYY HH:mm:ss [GMT]Z (z)'))
//       }))



//     // const tasks = [
//     //   {
//     //     start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 1),
//     //     end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 15),
//     //     name: "Some Project",
//     //     id: "ProjectSample",
//     //      progress: 50,
//     //     type: "project",
//     //     hideChildren: false,
//     //     styles: { progressColor: "#ffbb54", progressSelectedColor: "#ff9e0d" },
//     //   },
//     //   {
//     //     start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 1),
//     //     end: new Date(
//     //       currentDate.getFullYear(),
//     //       currentDate.getMonth(),
//     //       2,
//     //       12,
//     //       28
//     //     ),
//     //     name: "Idea",
//     //     id: "Task 0",
//     //      progress: 60,
//     //     type: "task",
//     //     project: "ProjectSample"
//     //   },
//     //   {
//     //     start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 2),
//     //     end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 4, 0, 0),
//     //     name: "Research",
//     //     id: "Task 1",
//     //      progress: 25,
//     //      dependencies: ["Task 0"],
//     //     type: "task",
//     //     project: "ProjectSample"
        
//     //   },
//     //   {
//     //     start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 4),
//     //     end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 8, 0, 0),
//     //     name: "Discussion with team",
//     //     id: "Task 2",
//     //      progress: 90,
//     //      dependencies: ["Task 1"],
//     //     type: "task",
//     //     project: "ProjectSample"
//     //   },
//     //   {
//     //     start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 8),
//     //     end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 9, 0, 0),
//     //     name: "Developing",
//     //     id: "Task 3",
//     //      progress: 2,
//     //      dependencies: ["Task 2"],
//     //     type: "task",
//     //     project: "ProjectSample"
//     //   },
//     //   {
//     //     start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 8),
//     //     end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 10),
//     //     name: "Review",
//     //     id: "Task 4",
//     //     type: "task",
//     //     // progress: 70,
//     //     // dependencies: ["Task 2"],
//     //     project: "ProjectSample"
//     //   },
//     //   {
//     //     start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 15),
//     //     end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 15),
//     //     name: "Release",
//     //     id: "Task 6",
//     //     // progress: currentDate.getMonth(),
//     //     type: "task",
//     //     // dependencies: ["Task 4"],
//     //     project: "ProjectSample"
//     //   },
      
//     // ];
//     //return tasks;
//   }
  

  // Your input date string
//   const inputDate = "2024-05-29T18:30:00.000+00:00";
  
  // Convert and format the date
  
  
//   console.log(formattedDate);

// let currentDate=new Date();

//   const Temptasks = [
//     {
//       start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 1),
//       end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 15),
//       name: "Some Project",
//       id: "ProjectSample",
//       progress: 25,
//       type: "project",
  
//       hideChildren: false,
//       styles: { progressColor: "#ffbb54", progressSelectedColor: "#ff9e0d" },
//     },
//     {
//       start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 1),
//       end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 2, 12, 28),
//       name: "Idea",
//       id: "Task 0",
//       progress: 120,
//       type: "task",
//       project: "ProjectSample",
//     },
//     {
//       start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 2),
//       end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 4, 0, 0),
//       name: "Research",
//       id: "Task 1",
//       progress: 25,
//       dependencies: ["Task 0"],
//       type: "task",
//       project: "ProjectSample",
//     },
//     {
//       start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 4),
//       end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 8, 0, 0),
//       name: "Discussion with team",
//       id: "Task 2",
//       progress: 10,
//       dependencies: ["Task 1"],
//       type: "task",
//       project: "ProjectSample",
//     },
//     {
//       start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 8),
//       end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 9, 0, 0),
//       name: "Developing",
//       id: "Task 3",
//       progress: 2,
//       dependencies: ["Task 2"],
//       type: "task",
//       project: "ProjectSample",
//     },
//     {
//       start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 8),
//       end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 10),
//       name: "Review",
//       id: "Task 4",
//       type: "task",
//       progress: 70,
//       dependencies: ["Task 2"],
//       project: "ProjectSample",
//     },
//     {
//       start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 15),
//       end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 15),
//       name: "Release",
//       id: "Task 6",
//       progress: currentDate.getMonth(),
//       type: "milestone",
//       dependencies: ["Task 4"],
//       project: "ProjectSample",
//     },
//     {
//       start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 18),
//       end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 19),
//       name: "Party Time",
//       id: "Task 9",
//       progress: 0,
//       isDisabled: true,
//       type: "project",
//     },
//   ];
  

//   console.log(Temptasks,"temptask");


  