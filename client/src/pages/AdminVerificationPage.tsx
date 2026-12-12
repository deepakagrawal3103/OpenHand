import React, { useState, useEffect } from 'react';
import { Building2, CheckCircle2, XCircle, Clock, ExternalLink, ShieldCheck } from 'lucide-react';

interface PendingNgo {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  darpanId: string | null;
  ngoCategory: string | null;
  createdAt: string;
  verificationStatus: string;
}

export const AdminVerificationPage: React.FC = () => {
  const [ngos, setNgos] = useState<PendingNgo[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const fetchPending = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      const res = await fetch('/api/auth/admin/pending-ngos', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) setNgos(data.data);
    } catch { /* ignore */ }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchPending(); }, []);

  const handleAction = async (userId: string, action: 'APPROVE' | 'REJECT') => {
    setActionLoading(userId + action);
    try {
      const token = localStorage.getItem('auth_token');
      const res = await fetch(`/api/auth/admin/approve-ngo/${userId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage(`NGO ${action === 'APPROVE' ? 'approved' : 'rejected'} successfully.`);
        fetchPending();
      }
    } catch { /* ignore */ }
    finally { setActionLoading(null); }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              NGO Verification Dashboard
            </h1>
            <p className="text-sm text-slate-500 mt-1">Review and approve NGO Darpan ID applications</p>
          </div>
          <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full border border-amber-200">
            Admin Only
          </span>
        </div>

        {message && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-700 font-medium">
            {message}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12 text-slate-400">Loading applications...</div>
        ) : ngos.length === 0 ? (
          <div className="text-center py-12">
            <CheckCircle2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">No pending NGO applications.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {ngos.map(ngo => (
              <div key={ngo.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-emerald-600" />
                      <span className="font-bold text-slate-900">{ngo.name}</span>
                      <span className="flex items-center gap-1 text-[10px] font-mono bg-amber-100 text-amber-700 px-2 py-0.5 rounded border border-amber-200">
                        <Clock className="w-3 h-3" /> PENDING
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">{ngo.email} • {ngo.phone}</div>
                    <div className="text-xs text-slate-600 font-mono bg-slate-50 px-2 py-1 rounded inline-block">
                      Darpan ID: <strong>{ngo.darpanId || 'Not provided'}</strong>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <a
                      href={`https://ngodarpan.gov.in`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Verify on Darpan
                    </a>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAction(ngo.id, 'REJECT')}
                        disabled={actionLoading === ngo.id + 'REJECT'}
                        className="px-3 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors flex items-center gap-1 disabled:opacity-50"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Reject
                      </button>
                      <button
                        onClick={() => handleAction(ngo.id, 'APPROVE')}
                        disabled={actionLoading === ngo.id + 'APPROVE'}
                        className="px-3 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors flex items-center gap-1 disabled:opacity-50"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
