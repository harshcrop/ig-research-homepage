
import React, { useState } from 'react';
import JSZip from 'jszip';

export const HeroContent: React.FC = () => {
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const handleDownload = async () => {
    setDownloadError(null);
    try {
      const zip = new JSZip();

      // Minimal extension manifest and README for users
      const manifest = {
        manifest_version: 3,
        name: 'IG Research (placeholder)',
        version: '0.0.1',
        description: 'Placeholder extension bundle for testing download and install instructions.',
        action: { default_popup: 'popup.html' }
      };

      zip.file('manifest.json', JSON.stringify(manifest, null, 2));
      zip.file('README.txt', 'This is a placeholder extension bundle generated for testing the download button. Replace with your real extension files before loading in Chrome.');
      zip.file('popup.html', '<!doctype html><meta charset="utf-8"><title>IG Research</title><body><h1>Placeholder</h1><p>This is a placeholder extension popup.</p></body>');

      const blob = await zip.generateAsync({ type: 'blob' });
      const objectUrl = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = 'ig-research-extension.zip';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(objectUrl);

      setShowInstallModal(true);
    } catch (err: any) {
      setDownloadError('Failed to create download: ' + (err?.message || String(err)));
    }
  };
  return (
    <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 animate-in fade-in slide-in-from-left duration-700">
      {/* Icon Wrapper */}
      <div className="w-16 h-16 bg-[#eef2ff] rounded-2xl flex items-center justify-center shadow-sm">
        <svg
          className="w-8 h-8 text-[#6366f1]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 20V10" />
          <path d="M18 20V4" />
          <path d="M6 20v-4" />
        </svg>
      </div>

      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#111827] leading-tight tracking-tight">
          IG Research
        </h1>
        <p className="text-lg text-slate-500 max-w-md font-medium leading-relaxed">
          The ultimate Instagram Data Collection Tool. Categorize profiles, scrape reels, and export comprehensive CSV reports effortlessly.
        </p>
      </div>

      <div className="space-y-4 w-full sm:w-auto">
        <button onClick={handleDownload} className="group relative w-full sm:w-auto px-8 py-4 bg-[#6366f1] text-white rounded-xl font-bold text-lg shadow-[0_10px_30px_-10px_rgba(99,102,241,0.4)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3">
          <svg
            className="w-5 h-5 transition-transform group-hover:translate-y-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M7 10l5 5m0 0l5-5m-5 5V3" />
          </svg>
          Download Extension
        </button>

        {downloadError && (
          <p className="text-sm text-red-600 mt-2">{downloadError}</p>
        )}

        {/* Install instructions modal (simple) */}
        {showInstallModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40" onClick={() => setShowInstallModal(false)} />
            <div className="relative max-w-lg w-full bg-white rounded-2xl p-6 shadow-lg z-10">
              <h3 className="text-lg font-bold">Download started — install instructions</h3>
              <p className="mt-3 text-sm text-slate-600">Chrome does not allow silent installation of extensions from downloaded .zip files. To install the extension you downloaded:</p>
              <ol className="mt-3 text-sm text-slate-600 list-decimal list-inside space-y-2">
                <li>Unzip the file you downloaded.</li>
                <li>Open Chrome and go to chrome://extensions/.</li>
                <li>Enable "Developer mode" (top-right).</li>
                <li>Click "Load unpacked" and select the extracted folder.</li>
              </ol>
              <p className="mt-3 text-xs text-slate-400">For one-click installs, publish the extension to the Chrome Web Store.</p>
              <div className="mt-4 flex justify-end">
                <button onClick={() => setShowInstallModal(false)} className="px-4 py-2 bg-[#6366f1] text-white rounded-xl font-bold">Close</button>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col items-center lg:items-start gap-1">
          <div className="flex items-center gap-2 text-[#22c55e] font-semibold text-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Compatible with Chrome 90+
          </div>
          <p className="text-slate-400 text-xs font-medium">Version 3.1.0 • 2.4MB</p>
        </div>
      </div>
    </div>
  );
};
