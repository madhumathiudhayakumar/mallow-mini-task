import React, { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import LoginScreen from "../Screens/LoginScreen";
import PrivateRoute from "./PrivateRoute";
import Loader from "../Components/Loader";

const UsersScreen = lazy(() => import("../Screens/UsersScreen"));

const AppRoutes = () => {
  return (
    <div>
      <BrowserRouter>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<LoginScreen />} />
            <Route
              path="/users"
              element={
                <PrivateRoute>
                  <UsersScreen />
                </PrivateRoute>
              }
            />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </div>
  );
};
export default AppRoutes;
