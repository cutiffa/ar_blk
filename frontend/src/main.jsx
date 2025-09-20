import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Moduls from './page/moduls.jsx'
import AddEditModul from './page/AddEditModul.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/moduls" replace />} />
        <Route path="/moduls" element={<Moduls />} />
        <Route path="/moduls/add" element={<AddEditModul />} />
        <Route path="/moduls/edit/:id" element={<AddEditModul />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
