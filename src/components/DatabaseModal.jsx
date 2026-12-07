import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Database,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  RefreshCw,
  ExternalLink,
  Server,
  Cloud,
  FileCode,
  X
} from 'lucide-react';

export const DatabaseModal = ({ isOpen, onClose }) => {
  const { dbStatus, recheckDatabaseConnection, addToast } = useApp();
  const [copied, setCopied] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  if (!isOpen) return null;

  const sampleUri = 'mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/swaploop?retryWrites=true&w=majority';

  const handleCopy = () => {
    navigator.clipboard?.writeText(sampleUri);
    setCopied(true);
    addToast('Sample MongoDB URI copied to clipboard!', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRecheck = async () => {
    setIsChecking(true);
    const result = await recheckDatabaseConnection();
    setIsChecking(false);
    if (result?.dbConnected) {
      addToast('🟢 Connected to MongoDB Atlas successfully!', 'success');
    } else if (result?.mongoUriConfigured) {
      addToast('⚠️ URI configured, but connection failed. Check your IP whitelist (0.0.0.0/0) & credentials.', 'warning');
    } else {
      addToast('No MONGODB_URI found in server/.env yet.', 'info');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 animate-in zoom-in-95">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              dbStatus.dbConnected ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
            }`}>
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">MongoDB Atlas Connection</h2>
              <p className="text-xs text-slate-500">Cloud database configuration for SwapLoop</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Banner */}
        <div className={`p-4 rounded-2xl border flex items-start gap-3.5 ${
          dbStatus.dbConnected
            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
            : dbStatus.status === 'offline'
            ? 'bg-rose-50 border-rose-200 text-rose-950'
            : 'bg-amber-50 border-amber-200 text-amber-950'
        }`}>
          {dbStatus.dbConnected ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          )}

          <div className="flex-1 text-xs">
            {dbStatus.dbConnected ? (
              <>
                <p className="font-bold text-sm text-emerald-900">Connected to MongoDB Atlas!</p>
                <p className="text-emerald-700 mt-0.5">
                  Your live listings, bookings, and student accounts are actively syncing with your cloud database ({dbStatus.databaseName || 'swaploop'}).
                </p>
              </>
            ) : dbStatus.status === 'offline' ? (
              <>
                <p className="font-bold text-sm text-rose-900">Backend Server Offline</p>
                <p className="text-rose-700 mt-0.5">
                  Start the backend API using <code className="bg-rose-100 px-1 py-0.5 rounded font-mono font-bold">npm run server</code> or <code className="bg-rose-100 px-1 py-0.5 rounded font-mono font-bold">node server/index.js</code>. Currently using resilient local storage.
                </p>
              </>
            ) : (
              <>
                <p className="font-bold text-sm text-amber-900">Waiting for MongoDB Atlas URI</p>
                <p className="text-amber-800 mt-0.5">
                  Backend API is running on port 5000. Add your MongoDB Atlas connection string to <code className="bg-amber-100 px-1 py-0.5 rounded font-mono font-bold">server/.env</code> to connect cloud storage!
                </p>
              </>
            )}
          </div>
        </div>

        {/* 3 Step Setup Guide */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Cloud className="w-3.5 h-3.5 text-emerald-600" />
            <span>How to connect your MongoDB Atlas in 3 steps:</span>
          </h3>

          <div className="space-y-2.5 text-xs text-slate-600">
            <div className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">1</span>
              <div>
                <p className="font-bold text-slate-800">Open your environment file</p>
                <p className="text-slate-500 font-mono text-[11px] mt-0.5">server/.env</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">2</span>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-800">Paste your MongoDB Atlas Connection String</p>
                <div className="mt-1.5 flex items-center justify-between gap-2 bg-slate-900 text-emerald-300 p-2 rounded-lg font-mono text-[10px]">
                  <span className="truncate">MONGODB_URI=mongodb+srv://...</span>
                  <button
                    onClick={handleCopy}
                    className="text-slate-400 hover:text-white shrink-0 px-1.5 py-0.5 rounded bg-slate-800 flex items-center gap-1"
                    title="Copy sample URI format"
                  >
                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">3</span>
              <div>
                <p className="font-bold text-slate-800">Save & It Auto-Seeds!</p>
                <p className="text-slate-500 mt-0.5">
                  As soon as MongoDB connects, SwapLoop automatically creates and seeds the initial catalog, users, and orders into your cluster.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="border-t border-slate-100 pt-4 flex items-center justify-between gap-3">
          <a
            href="https://cloud.mongodb.com"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-bold text-slate-500 hover:text-emerald-700 flex items-center gap-1 transition-colors"
          >
            <span>Open MongoDB Atlas Console</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            onClick={handleRecheck}
            disabled={isChecking}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
            <span>{isChecking ? 'Checking Connection...' : 'Recheck Connection'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DatabaseModal;
