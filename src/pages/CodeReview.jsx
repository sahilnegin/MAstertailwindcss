import React from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import ReactDOM from 'react-dom/client';

import { Routes, Route, Link } from 'react-router-dom'
import Dashboard from '../components/Card';
const CodeReview = () => {
  return (
 <div className="flex h-screen">
  <Sidebar />
  <div className="flex flex-col flex-1">
    <Navbar />
   <div className='mt-2 ml-2 grid grid-cols-1 space-y-2 sm:grid-cols-3'>
    <Dashboard digits={0} title={"New Merge"} when={"Just Now"} />
    <Dashboard digits={0} title={"New Merge"} when={"Just Now"} />
    <Dashboard digits={0} title={"New Merge"} when={"Just Now"} />
    <Dashboard digits={0} title={"New Merge"} when={"Just Now"} />
    <Dashboard digits={0} title={"New Merge"} when={"Just Now"} />
    <Dashboard digits={0} title={"New Merge"} when={"Just Now"} />
   </div>
  </div>
</div>

  )
}

export default CodeReview