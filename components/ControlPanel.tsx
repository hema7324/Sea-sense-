
import React, { useState } from 'react';
import Card from './shared/Card';
import Button from './shared/Button';
import LostAndFoundModal from './LostAndFoundModal';
import { Alert } from '../types';

interface ControlPanelProps {
  latestAlert: Alert | null;
  isLoading: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ latestAlert, isLoading }) => {
  const [showPaModal, setShowPaModal] = useState(false);
  const [showDispatchModal, setShowDispatchModal] = useState(false);
  const [showLostFoundModal, setShowLostFoundModal] = useState(false);
  
  const handleAction = (action: 'pa' | 'dispatch') => {
      if (action === 'pa') setShowPaModal(true);
      if (action === 'dispatch') setShowDispatchModal(true);
  }

  const ActionModal: React.FC<{title: string, content: string, onClose: () => void}> = ({ title, content, onClose }) => (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center" onClick={onClose}>
        <div className="bg-slate-800 rounded-lg shadow-xl p-6 w-full max-w-lg border border-slate-700" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-cyan-400 mb-4">{title}</h3>
            <p className="text-slate-300 whitespace-pre-wrap bg-slate-900 p-4 rounded-md">{content}</p>
            <div className="mt-6 text-right">
                <Button onClick={onClose}>Close</Button>
            </div>
        </div>
    </div>
  );

  return (
    <>
      <Card title="Autonomous Response Control" className="h-full" icon={
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 16v-2m8-8h-2M4 12H2m15.364 6.364l-1.414-1.414M6.05 6.05L4.636 4.636m12.728 0l-1.414 1.414M6.05 17.95l1.414-1.414" />
          </svg>
      }>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-slate-300 mb-2">AI Recommended Actions</h4>
            <div className="p-3 rounded-md bg-slate-900/70 border border-slate-700 space-y-3">
              <Button onClick={() => handleAction('pa')} disabled={!latestAlert || isLoading} className="w-full">
                Simulate PA Announcement
              </Button>
              <Button onClick={() => handleAction('dispatch')} variant="secondary" disabled={!latestAlert || isLoading} className="w-full">
                Simulate Volunteer Dispatch
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-slate-300 mb-2">Additional Systems</h4>
             <div className="p-3 rounded-md bg-slate-900/70 border border-slate-700">
                <Button onClick={() => setShowLostFoundModal(true)} variant="secondary" className="w-full">
                    Lost & Found System
                </Button>
            </div>
          </div>
        </div>
      </Card>
      {showPaModal && latestAlert && (
          <ActionModal title="Simulated PA Announcement" content={latestAlert.paMessage} onClose={() => setShowPaModal(false)} />
      )}
      {showDispatchModal && latestAlert && (
          <ActionModal title="Simulated Volunteer Dispatch" content={latestAlert.dispatchMessage} onClose={() => setShowDispatchModal(false)} />
      )}
      {showLostFoundModal && (
        <LostAndFoundModal onClose={() => setShowLostFoundModal(false)} />
      )}
    </>
  );
};

export default ControlPanel;
