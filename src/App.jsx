import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Topbar from './components/layout/Topbar';
import SummaryBar from './components/layout/SummaryBar';
import SatkerBar from './components/layout/SatkerBar';
import Footer from './components/layout/Footer';
import Toast from './components/shared/Toast';
import Modal from './components/shared/Modal';
import Dashboard from './pages/Dashboard';
import DetailView from './pages/DetailView';
import SubmitPage from './pages/SubmitPage';

function DashboardLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-page">
      <Topbar />
      <SummaryBar />
      <SatkerBar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/detail/:tripId" element={<DetailView />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Toast />
        <Modal />
        <Routes>
          <Route path="/submit/:tripId" element={<SubmitPage />} />
          <Route path="/*" element={<DashboardLayout />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
