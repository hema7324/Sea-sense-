
import React, { useState } from 'react';
import Button from './shared/Button';

interface LostAndFoundModalProps {
  onClose: () => void;
}

const LostAndFoundModal: React.FC<LostAndFoundModalProps> = ({ onClose }) => {
  const [photo, setPhoto] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'searching' | 'found' | 'not_found'>('idle');
  const [fileName, setFileName] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(e.target.files[0]);
      setFileName(e.target.files[0].name);
    }
  };
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photo || !consent) return;
    setStatus('searching');
    // Simulate AI search
    setTimeout(() => {
        // 50% chance of finding the person
        setStatus(Math.random() > 0.5 ? 'found' : 'not_found');
    }, 3000);
  }

  const renderStatus = () => {
    switch (status) {
        case 'searching':
            return <p className="text-yellow-400 mt-4 text-center">Searching limited-search camera zones... (This is a simulation)</p>;
        case 'found':
            return <p className="text-green-400 mt-4 text-center">Match found! A notification has been sent to the reporting party with meetup instructions at Zone B security post.</p>;
        case 'not_found':
            return <p className="text-red-400 mt-4 text-center">No match found in designated search zones. Please check back later or visit a security post.</p>;
        default:
            return null;
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="bg-slate-800 rounded-lg shadow-xl p-6 w-full max-w-lg border border-slate-700" onClick={e => e.stopPropagation()}>
        <h3 className="text-xl font-bold text-cyan-400 mb-4">Lost & Found Reporting Kiosk</h3>
        
        <form onSubmit={handleSearch}>
          <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Upload photo of missing person</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-600 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                        <svg className="mx-auto h-12 w-12 text-slate-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
                        <div className="flex text-sm text-slate-400">
                            <label htmlFor="file-upload" className="relative cursor-pointer bg-slate-700 rounded-md font-medium text-cyan-400 hover:text-cyan-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-slate-800 focus-within:ring-cyan-500 px-2">
                                <span>Upload a file</span>
                                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
                            </label>
                            <p className="pl-1">or drag and drop</p>
                        </div>
                         {fileName && <p className="text-xs text-slate-500">{fileName}</p>}
                    </div>
                </div>
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input id="consent" name="consent" type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="focus:ring-cyan-500 h-4 w-4 text-cyan-600 border-slate-500 rounded bg-slate-700" />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="consent" className="font-medium text-slate-300">I give consent for this photo to be used for a one-time search.</label>
                <p className="text-slate-400">The image will be deleted after 24 hours or when the case is resolved.</p>
              </div>
            </div>
          </div>

          {renderStatus()}

          <div className="mt-6 flex justify-end space-x-3">
            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={!photo || !consent || status === 'searching'} isLoading={status === 'searching'}>
              {status === 'searching' ? 'Searching...' : 'Initiate Search'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LostAndFoundModal;
