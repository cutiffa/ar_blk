import Sidebar from './layouts/sidebar.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import ArsipDokumen from './page/arsipDokumen.jsx'
import Dashboard from './page/dashboard.jsx'
import Kelas from './page/kelas.jsx'
import Moduls from './page/moduls.jsx'
import TambahModul from './page/TambahModul.jsx'
import EditModul from './page/EditModul.jsx'

function App() {
  return (
    <>
      <div>
        <BrowserRouter>
          <Sidebar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/moduls" element={<Moduls />} />
            <Route path="/moduls/add" element={<TambahModul />} />
            <Route path="/moduls/edit/:id" element={<EditModul />} />
            <Route path="/arsip-dokumen" element={<ArsipDokumen />} />
            <Route path="/kelas" element={<Kelas />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App

