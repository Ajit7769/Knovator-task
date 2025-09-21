import React, { useState, useEffect } from "react";
import Sidebar from "../Sidebar";
import { Outlet } from "react-router-dom";
import Header from "../Header";

export default function DefaultLayout() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isActive, setIsActive] = useState(false);
  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
    setIsActive(!isActive);
  };

  return (
    <div className="flex h-screen overflow-hidden relative">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Content */}
      <div className={`flex flex-col flex-1 ${isSidebarOpen ? "body-content" : ""}`}>
        <Header toggleSidebar={toggleSidebar} isActive={isActive} />

        {/* Page Content */}
        <div className="bg-tertiary">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
