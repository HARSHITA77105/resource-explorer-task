import { useState } from "react";
import "./App.css";
import { Provider } from "react-redux";
import { ThemeProvider } from "@emotion/react";
import { store } from "./redux/Store";
import MainRouting from "./routes/MainRouting";
import SnackBarAlert from "./common_components/popups/SnackBarAlert";
import { customTheme } from "./themes/CustomTheme";
import {ProjectProvider} from './context/ProjectContext'

function App() {
  const [theme, setTheme] = useState();
  return (
    <>
      <Provider store={store}>
        <ProjectProvider>
          <ThemeProvider theme={customTheme}>
            <MainRouting />
        
          </ThemeProvider>
          <SnackBarAlert />


        </ProjectProvider>

      </Provider>
    </>
  );
}

export default App;
