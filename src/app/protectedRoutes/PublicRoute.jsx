import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const PublicRoute = () => {
  let { employee, checkingSession } = useSelector((store) => store.auth);

  if (checkingSession) return <h1>Loading...</h1>;

  if (employee) {
    return <Navigate to="/home" />;
  }

  return <Outlet />;
};

export default PublicRoute;
