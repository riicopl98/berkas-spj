import { createContext, useContext, useState, useCallback } from 'react';
import { initialTrips } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [trips, setTrips] = useState(initialTrips);
  const [toasts, setToasts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const addTrip = useCallback((tripData) => {
    const newTrip = {
      id: `trip-${Date.now()}`,
      traveler: {
        name: tripData.namaPPTK,
        nip: '',
        unit: 'PPTK',
        division: '',
      },
      destination: tripData.tujuan,
      dateStart: tripData.tanggalBerangkat,
      dateEnd: tripData.tanggalKembali,
      durationDays: Math.max(
        1,
        Math.round(
          (new Date(tripData.tanggalKembali) - new Date(tripData.tanggalBerangkat)) /
            (1000 * 60 * 60 * 24)
        ) + 1
      ),
      purpose: tripData.keperluan,
      budgetLine: {
        code: tripData.kodeAnggaran,
        label:
          tripData.kodeAnggaran === '521219'
            ? 'Belanja Perjalanan Dinas Biasa'
            : 'Belanja Perjalanan Dinas Dalam Kota',
      },
      status: 'menunggu',
      documents: [
        { id: 'spt', name: 'Surat Perintah Tugas (SPT)', description: 'Ditandatangani PA/KPA', status: 'waiting', receivedAt: null },
        { id: 'sppd', name: 'Surat Perjalanan Dinas (SPPD)', description: 'Ditandatangani dan distempel tujuan', status: 'waiting', receivedAt: null },
        { id: 'rincian', name: 'Rincian biaya perjalanan dinas', description: 'Rekapitulasi biaya', status: 'waiting', receivedAt: null },
        { id: 'transport', name: 'Kwitansi transportasi', description: 'Tiket atau bukti pembayaran', status: 'waiting', receivedAt: null },
        { id: 'hotel', name: 'Kwitansi akomodasi / hotel', description: 'Bukti pembayaran penginapan', status: 'waiting', receivedAt: null },
        { id: 'laporan', name: 'Laporan hasil perjalanan dinas', description: 'Laporan tertulis hasil kegiatan', status: 'waiting', receivedAt: null },
        { id: 'hadir', name: 'Daftar hadir / bukti kehadiran', description: 'Jika ada', status: 'waiting', receivedAt: null },
      ],
      issues: ['PPTK belum mengunggah dokumen apapun.'],
      taxNote: null,
      events: [
        {
          timestamp: new Date().toLocaleString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
          description: 'Paket dibuat oleh Siti Rahayu',
          actor: 'Siti Rahayu',
        },
      ],
      linkSentAt: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    };
    setTrips((prev) => [newTrip, ...prev]);
    return newTrip;
  }, []);

  return (
    <AppContext.Provider value={{ trips, addTrip, toasts, showToast, isModalOpen, setIsModalOpen }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
