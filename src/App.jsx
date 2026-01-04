import React from 'react'


import { Routes, Route, Link } from 'react-router-dom'
import CodeReview from './pages/CodeReview'


export default function App() {
  return (
    <Routes>
      <Route >
        <Route path="/code-review" element={<CodeReview />} />
        {/* <Route path="/merge" element={<MergeCode />} /> */}
      </Route>
    </Routes>
  );
}