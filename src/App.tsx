import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ClinicProvider } from './context/ClinicContext';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingDrawerModal } from './components/BookingDrawerModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

// Multi-Page Routes
import { HomePage } from './pages/HomePage';
import { EspecialidadesPage } from './pages/EspecialidadesPage';
import { TratamientosPage } from './pages/TratamientosPage';
import { TratamientoDetailPage } from './pages/TratamientoDetailPage';
import { AntesDespuesPage } from './pages/AntesDespuesPage';
import { DoctorPage } from './pages/DoctorPage';
import { FinanciamientoPage } from './pages/FinanciamientoPage';
import { SedesPage } from './pages/SedesPage';

export const App: React.FC = () => {
  return (
    <ClinicProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-[#FAF8F5] text-[#181A1F] selection:bg-[#181A1F] selection:text-white font-sans flex flex-col justify-between">
          <Navbar />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/especialidades" element={<EspecialidadesPage />} />
              <Route path="/tratamientos" element={<TratamientosPage />} />
              <Route path="/tratamiento/:id" element={<TratamientoDetailPage />} />
              <Route path="/antes-y-despues" element={<AntesDespuesPage />} />
              <Route path="/dr-adrian-castellanos" element={<DoctorPage />} />
              <Route path="/financiamiento" element={<FinanciamientoPage />} />
              <Route path="/sedes" element={<SedesPage />} />
              {/* Fallback to Home */}
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          <Footer />

          <BookingDrawerModal />
          <FloatingWhatsApp />
        </div>
      </BrowserRouter>
    </ClinicProvider>
  );
};

export default App;
