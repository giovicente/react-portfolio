import React, { useLayoutEffect } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import Home from '../pages/Home'
import CodingPortfolio from '../pages/CodingPortfolio'
import EngineeringPortfolio from '../pages/EngineeringPortfolio'

export default function AppRouter() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  useLayoutEffect(() => {
    if (navigationType === 'PUSH') {
      window.scrollTo(0, 0)
    }
  }, [pathname, navigationType])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/coding" element={<CodingPortfolio />} />
      <Route path="/engineering" element={<EngineeringPortfolio />} />
    </Routes>
  )
}
