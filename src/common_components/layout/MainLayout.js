import React from 'react'

import { useSelector } from 'react-redux'
import ErrorBoundary from '../utils/ErrorBoundary'

// import NewAppBar from './newAppBar'
import NewAppBar from '../layout/updatedAppbar/updatedAppbar'

// import NewAppBar from '../layout/Appbar2'



const MainLayout = ({ children }) => {


  const authData = useSelector((state) => state?.authSlice?.value)
  console.log(children, "children inside")
  // debugger
  return (
    // <div>
    //   {authData?.token ? <MiniDrawer>
    //     <ErrorBoundary>
    //       {children}
    //     </ErrorBoundary>
    //   </MiniDrawer> : <ErrorBoundary>{children}</ErrorBoundary>}
    // </div>



    <div>
      {authData?.token ? <NewAppBar>
        <ErrorBoundary>
          {children}
         {/* <div
              style={{
                flex: 1,
                overflow: 'auto',
              }}
            >
              {children}
            </div> */}
        </ErrorBoundary>
      </NewAppBar> : <ErrorBoundary>{children}</ErrorBoundary>}
    </div>
  )
}

export default MainLayout