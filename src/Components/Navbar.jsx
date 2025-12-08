import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Button, Layout } from "antd";
import { LogoutOutlined } from "@ant-design/icons";

import { logout } from "../redux/slices/AuthSlice";

const { Header } = Layout;

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { users } = useSelector((state) => state.user);
  const userEmail = localStorage.getItem("userEmail");

  const matchedUser = users?.data?.find((u) => u.email === userEmail);

  useEffect(() => {
    if (matchedUser) {
      const fullName = `${matchedUser.first_name} ${matchedUser.last_name}`;
      localStorage.setItem("userName", fullName);
    }
  }, [matchedUser]);

  const displayName = localStorage.getItem("userName") || userEmail || "Guest";

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };
  return (
    <Header
      style={{
        background: "#070707",
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "0 20px",
        gap: "15px",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%", 
        zIndex: 1000, 
      }}
    >
      <Button type="link" style={{ color: "white" }}>
        {displayName}
      </Button>

      <Button
        onClick={handleLogout}
        type="primary"
        danger
        shape="square"
        icon={<LogoutOutlined />}
        style={{ border: "none" }}
      />
    </Header>
  );
};

export default Navbar;
