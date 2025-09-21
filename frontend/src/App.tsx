import React from 'react';
import {Routes, Route } from 'react-router-dom';
import DefaultLayout from './app/components/layout/DefaultLayout';
import DashboardIndex from './app/pages/dashboard';
import { App_Url } from './app/utils/static';
import AddVehicleIndex from './app/pages/add vehicke';
import SearchVehicleIndex from './app/pages/search and book';

export default function App() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<DefaultLayout />}>
          <Route index element={<DashboardIndex />} />
          <Route path={App_Url.link.ADD_VEHICLE} element={<AddVehicleIndex />} />
          <Route path={App_Url.link.SEARCH_VEHICLE} element={<SearchVehicleIndex />} />
        </Route>
      </Routes>
    </main>
  );
}
