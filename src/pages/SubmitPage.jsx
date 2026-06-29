import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import SubmitHeader from '../components/submit/SubmitHeader';
import StepProgress from '../components/submit/StepProgress';
import StepIdentitas from '../components/submit/StepIdentitas';
import StepDokumen from '../components/submit/StepDokumen';
import StepKonfirmasi from '../components/submit/StepKonfirmasi';

function loadState(tripId) {
  try {
    const raw = localStorage.getItem(`berkas_submit_${tripId}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveState(tripId, state) {
  try {
    localStorage.setItem(`berkas_submit_${tripId}`, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export default function SubmitPage() {
  const { tripId } = useParams();
  const { trips } = useApp();
  const trip = trips.find((t) => t.id === tripId);

  const saved = loadState(tripId);

  const [step, setStep] = useState(saved?.step ?? 1);
  const [docIndex, setDocIndex] = useState(saved?.docIndex ?? 0);
  const [uploads, setUploads] = useState(saved?.uploads ?? {});
  const [skipped, setSkipped] = useState(saved?.skipped ?? []);
  const [submittedAt, setSubmittedAt] = useState(saved?.submittedAt ?? null);

  // Persist on every change
  useEffect(() => {
    saveState(tripId, { step, docIndex, uploads: {}, skipped, submittedAt });
  }, [tripId, step, docIndex, skipped, submittedAt]);

  if (!trip) {
    return (
      <div className="min-h-screen bg-bg-page flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-text-secondary text-sm">Paket SPJ tidak ditemukan.</p>
          <p className="text-text-muted text-xs mt-1">Periksa link yang Anda terima.</p>
        </div>
      </div>
    );
  }

  function handleUpload(docId, file) {
    setUploads((prev) => {
      const next = { ...prev };
      if (file === null) {
        delete next[docId];
      } else {
        next[docId] = file;
      }
      return next;
    });
  }

  function handleSkip() {
    const docId = trip.documents[docIndex].id;
    setSkipped((prev) => (prev.includes(docId) ? prev : [...prev, docId]));
    advanceDoc();
  }

  function advanceDoc() {
    if (docIndex < trip.documents.length - 1) {
      setDocIndex((i) => i + 1);
    } else {
      setStep(3);
    }
  }

  function handleDocNext() {
    advanceDoc();
  }

  function handleSubmit() {
    const ts = new Date().toLocaleString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    setSubmittedAt(ts);
    saveState(tripId, { step: 3, docIndex, uploads: {}, skipped, submittedAt: ts });
  }

  return (
    <div className="min-h-screen bg-bg-page py-6 px-4">
      <div className="max-w-[480px] mx-auto">
        {/* Header */}
        <SubmitHeader trip={trip} />

        {/* Card */}
        <div className="bg-white rounded-xl border border-border p-5">
          <StepProgress current={step} />

          {step === 1 && (
            <StepIdentitas trip={trip} onNext={() => setStep(2)} />
          )}

          {step === 2 && (
            <StepDokumen
              documents={trip.documents}
              docIndex={docIndex}
              uploads={uploads}
              onUpload={handleUpload}
              onSkip={handleSkip}
              onNext={handleDocNext}
              onBack={() => {
                if (docIndex > 0) setDocIndex((i) => i - 1);
                else setStep(1);
              }}
            />
          )}

          {step === 3 && (
            <StepKonfirmasi
              documents={trip.documents}
              uploads={uploads}
              skipped={skipped}
              onSubmit={handleSubmit}
              submittedAt={submittedAt}
            />
          )}
        </div>
      </div>
    </div>
  );
}
