import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import MainLayout from "../common_components/layout/MainLayout";

// import Login from '../pages/login/Login'

import ProductsList from "../shoppingSite/ProductsList";
import ViewProduct from "../shoppingSite/ViewProduct";
import CommonSkeleton from "../common_components/popups/CommonSkeletonLoader";

const MainRouting = () => {
  return (
    <Router>
      <Suspense fallback={<CommonSkeleton height={250} />}>
        <Routes >
          <Route></Route>
          {/* <Route path="/" element={<WelcomeScreen />}></Route> */}
          {/* <Route path="/" element={<Login />}></Route> */}
          <Route path="/" element={<MainLayout children={<ProductsList />} />}>
          </Route>
          <Route path="/product/:id" element={<MainLayout children={<ViewProduct />} />}>
          </Route>
       


         
        </Routes>
      </Suspense>
    </Router>
  );
};

export default MainRouting;
