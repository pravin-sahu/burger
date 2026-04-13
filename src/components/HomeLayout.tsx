import React from "react";
import Header from "./Header";

import { Outlet } from "react-router-dom";

function HomeLayout() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-y-auto ">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default HomeLayout;
