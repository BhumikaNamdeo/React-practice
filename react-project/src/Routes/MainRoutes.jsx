import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from '../pages/Home'
import BillingReport from '../pages/BillingReport'
import BranchMaster from '../pages/BranchMaster'
import LocationMaster from '../pages/LocationMaster'
import DocketAllotment from '../pages/DocketAllotment'
import ConsignorMaster from '../pages/ConsignorMaster'
import MasterProcess from '../pages/MasterProcess'



const MainRoutes = () => {
  return (
   <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/billing" element={<BillingReport />} />
          <Route path="/branch" element={<BranchMaster />} />
          <Route path="/consignor" element={<ConsignorMaster />} />
          <Route path="/docket" element={<DocketAllotment />} />
          <Route path="/location" element={<LocationMaster />} />
          <Route path="/process" element={<MasterProcess />} />
    </Routes>
  )
}

export default MainRoutes