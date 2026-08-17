import React, { useState, useEffect } from 'react';
import { CommitmentData } from '../types';
import { HeartHandshake, Send, CheckCircle2, Shield, Share2, Award, Download, Sparkles, UserCheck, Phone, Mail, MapPin, X, LogIn, LogOut, User } from 'lucide-react';
import { db, auth, googleProvider, signInWithPopup, signOut, handleFirestoreError, OperationType, isFirebaseConfigured } from '../lib/firebase';
import { collection, query, orderBy, limit, onSnapshot, addDoc } from 'firebase/firestore';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { publicPledgeWritePayload, toPublicPledge } from '../lib/publicPledge';

interface CommitmentSectionProps {
  initialAmount?: number;
  initialFrequency?: 'monthly' | 'one-time';
}

export const CommitmentSection: React.FC<CommitmentSectionProps> = ({
  initialAmount = 25,
  initialFrequency = 'monthly',
}) => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [formData, setFormData] = useState<CommitmentData>({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    supportType: initialFrequency === 'monthly' ? 'Monthly Donor' : 'One-Time Pledge',
    amount: initialAmount,
    message: '',
  });

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) return;
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (user) {
        setFormData((prev) => ({
          ...prev,
          fullName: user.displayName || prev.fullName,
          email: user.email || prev.email,
        }));
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      amount: initialAmount,
      supportType: initialFrequency === 'monthly' ? 'Monthly Donor' : 'One-Time Pledge',
    }));
  }, [initialAmount, initialFrequency]);

  const [loading, setLoading] = useState(false);
  const [submittedCommitment, setSubmittedCommitment] = useState<CommitmentData | null>(null);
  const [recentCommitments, setRecentCommitments] = useState<CommitmentData[]>([]);

  useEffect(() => {
    const applyPublicList = (rows: CommitmentData[]) => {
      if (rows.length > 0) {
        setRecentCommitments(rows);
      }
    };

    let unsubscribe = () => {};

    if (isFirebaseConfigured && db) {
      const pledgesRef = collection(db, 'publicPledges');
      const q = query(pledgesRef, orderBy('createdAt', 'desc'), limit(30));

      unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const fetched = snapshot.docs.map((docSnap) => {
            const publicRow = toPublicPledge(docSnap.data() as Record<string, unknown>, docSnap.id);
            return {
              id: publicRow.id,
              fullName: publicRow.fullName,
              email: '',
              phone: '',
              city: publicRow.city,
              supportType: publicRow.supportType as CommitmentData['supportType'],
              amount: publicRow.amount,
              message: publicRow.message,
              createdAt: publicRow.createdAt,
            };
          });
          applyPublicList(fetched);
        },
        (error) => {
          console.error('Could not load public pledges');
          void error;
        },
      );
    }

    fetch('/api/commitments')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.commitments) && data.commitments.length > 0) {
          setRecentCommitments((prev) => {
            if (prev.length > 0) return prev;
            return data.commitments.map((row: Record<string, unknown>) => {
              const publicRow = toPublicPledge(row, String(row.id || ''));
              return {
                id: publicRow.id,
                fullName: publicRow.fullName,
                email: '',
                phone: '',
                city: publicRow.city,
                supportType: publicRow.supportType as CommitmentData['supportType'],
                amount: publicRow.amount,
                message: publicRow.message,
                createdAt: publicRow.createdAt,
              };
            });
          });
        }
      })
      .catch(() => {});

    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    if (!isFirebaseConfigured || !auth) return;
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error('Google Auth login error:', err);
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) return;

    setLoading(true);

    const createdAt = new Date().toISOString();
    const newCommitmentPayload = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: (formData.phone || '').trim(),
      city: (formData.city || 'Pakistan').trim(),
      supportType: formData.supportType,
      amount: formData.amount || 25,
      message: (formData.message || '').trim(),
      createdAt,
      ...(currentUser?.uid ? { userId: currentUser.uid } : {}),
    };

    const publicPayload = publicPledgeWritePayload(newCommitmentPayload);

    try {
      if (isFirebaseConfigured && db) {
        const docRef = await addDoc(collection(db, 'commitments'), newCommitmentPayload);
        await addDoc(collection(db, 'publicPledges'), publicPayload);
        setSubmittedCommitment({
          id: docRef.id,
          ...newCommitmentPayload,
        });
      } else {
        throw new Error('Firebase is not configured');
      }

      await fetch('/api/commitments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCommitmentPayload),
      }).catch(() => {});
    } catch (error) {
      try {
        const res = await fetch('/api/commitments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newCommitmentPayload),
        });
        const data = await res.json();
        if (data.success && data.commitment) {
          setSubmittedCommitment({
            ...newCommitmentPayload,
            id: data.commitment.id,
          });
        } else {
          throw new Error('Fallback failed');
        }
      } catch {
        handleFirestoreError(error, OperationType.WRITE, 'commitments');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="commit" className="py-20 bg-[#050b14] relative border-b border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Pledge Action Today</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-[#Space_Grotesk]">
            Commit to the Cause
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Join thousands of advocates, donors, and technicians uniting to end contaminated water across Pakistan. Fill out your commitment below.
          </p>
        </div>

        {/* Grid: Form & Live Commitments Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Action Form (Left 7 Cols) */}
          <div className="lg:col-span-7 rounded-3xl bg-slate-900 border border-cyan-500/30 p-6 sm:p-10 shadow-2xl relative">
            <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2 font-[#Space_Grotesk]">
              Your Clean Water Pledge
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              All contributions directly support solar Reverse Osmosis equipment installation and field operations in Sindh, Balochistan, and Punjab.
            </p>

            {/* Firebase Auth Google Sign-In Header Banner */}
            <div className="mb-6 p-3.5 rounded-2xl bg-[#050b14] border border-cyan-500/20 flex flex-wrap items-center justify-between gap-3">
              {currentUser ? (
                <div className="flex items-center gap-3">
                  {currentUser.photoURL ? (
                    <img src={currentUser.photoURL} alt={currentUser.displayName || 'User'} className="w-8 h-8 rounded-full border border-cyan-400" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-cyan-950 border border-cyan-400 flex items-center justify-center text-cyan-300 font-bold text-xs">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                  <div>
                    <p className="text-xs font-bold text-white">{currentUser.displayName || 'Signed In Supporter'}</p>
                    <p className="text-[10px] text-cyan-400 font-mono">{currentUser.email}</p>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-slate-300">
                  <span className="font-semibold text-white">Quick Autofill:</span> Sign in with Google to link your Firebase pledge.
                </div>
              )}

              {currentUser ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-lg bg-red-950/40 border border-red-500/30 text-red-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="px-3.5 py-1.5 rounded-lg bg-cyan-950 border border-cyan-400 hover:bg-cyan-900 text-cyan-300 hover:text-white text-xs font-bold flex items-center gap-2 transition-all shadow-sm"
                >
                  <LogIn className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Sign In with Google</span>
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Ayesha Malik"
                    className="w-full px-4 py-3 rounded-xl bg-[#050b14] border border-cyan-500/20 text-white text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#050b14] border border-cyan-500/20 text-white text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+92 300 0000000"
                    className="w-full px-4 py-3 rounded-xl bg-[#050b14] border border-cyan-500/20 text-white text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    City / Country
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Karachi / Overseas"
                    className="w-full px-4 py-3 rounded-xl bg-[#050b14] border border-cyan-500/20 text-white text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              {/* Support Type Radio Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Commitment Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'Monthly Donor',
                    'One-Time Pledge',
                    'Volunteer',
                    'Community Advocate',
                    'Corporate Partner',
                  ].map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setFormData({ ...formData, supportType: type as any })}
                      className={`px-3 py-2.5 rounded-xl text-xs font-semibold border text-center transition-all ${
                        formData.supportType === type
                          ? 'bg-cyan-500 text-black border-cyan-400 font-bold shadow-md'
                          : 'bg-[#050b14] text-slate-300 border-white/10 hover:border-cyan-500/40'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount slider / input if financial */}
              {(formData.supportType === 'Monthly Donor' || formData.supportType === 'One-Time Pledge') && (
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Target Pledge Amount (USD)
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min="5"
                      value={formData.amount || 25}
                      onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                      className="w-32 px-4 py-3 rounded-xl bg-[#050b14] border border-cyan-500/20 text-cyan-300 font-mono font-bold text-lg text-center"
                    />
                    <span className="text-xs text-slate-400">
                      Calculates to ~{((formData.amount || 25) * 480).toLocaleString()} liters of clean RO water
                    </span>
                  </div>
                </div>
              )}

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Personal Message / Inspiration
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Why is clean water access personal to you?"
                  className="w-full px-4 py-3 rounded-xl bg-[#050b14] border border-cyan-500/20 text-white text-sm focus:outline-none focus:border-cyan-400 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-extrabold text-sm uppercase tracking-wider shadow-xl shadow-cyan-400/25 transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span className="animate-pulse">Registering Commitment...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Commitment</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Live Recent Commitments Feed (Right 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-3xl bg-slate-900/60 border border-cyan-500/30 p-6 sm:p-8 backdrop-blur-md">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-cyan-400" />
                  <h4 className="font-extrabold text-white text-lg font-[#Space_Grotesk]">
                    Recent Advocates & Donors
                  </h4>
                </div>
                <span className="px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono text-xs font-bold">
                  {recentCommitments.length} Total
                </span>
              </div>

              {/* Feed items */}
              <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
                {recentCommitments.map((cmt) => (
                  <div
                    key={cmt.id}
                    className="p-4 rounded-2xl bg-[#050b14] border border-white/5 hover:border-cyan-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-white text-sm">{cmt.fullName}</span>
                      <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded">
                        {cmt.supportType}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mb-2">
                      {cmt.city || 'Pakistan'} • {cmt.amount ? `$${cmt.amount}` : 'Advocate'}
                    </p>
                    {cmt.message && (
                      <p className="text-xs text-slate-300 italic border-l border-cyan-500/40 pl-2">
                        &ldquo;{cmt.message}&rdquo;
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal & Shareable Certificate Badge */}
      {submittedCommitment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg bg-[#080f1a] border-2 border-cyan-400 rounded-3xl p-8 shadow-2xl text-center overflow-hidden">
            <button
              onClick={() => setSubmittedCommitment(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Certificate Header */}
            <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center mx-auto mb-4 text-cyan-400 shadow-lg shadow-cyan-400/30">
              <Award className="w-8 h-8" />
            </div>

            <span className="px-3 py-1 rounded-full bg-cyan-950 border border-cyan-400 text-cyan-300 text-xs font-bold uppercase tracking-widest">
              OFFICIAL COMMITMENT CERTIFICATE
            </span>

            <h3 className="text-2xl font-black text-white mt-3 mb-1 font-[#Space_Grotesk]">
              Thank You, {submittedCommitment.fullName}!
            </h3>
            <p className="text-xs text-cyan-300 font-mono mb-6">
              Certificate ID: {submittedCommitment.id}
            </p>

            {/* Certificate Body Card */}
            <div className="p-6 rounded-2xl bg-[#050b14] border border-cyan-500/30 mb-6 text-left">
              <div className="flex justify-between items-center text-xs text-slate-400 mb-3 pb-2 border-b border-white/10">
                <span>Pledge Level</span>
                <span className="font-bold text-cyan-300">{submittedCommitment.supportType}</span>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed mb-4">
                This certifies that <strong className="text-white">{submittedCommitment.fullName}</strong> has pledged active support to the Pakistan Clean Water Movement, powering sustainable solar Reverse Osmosis filtration for rural communities.
              </p>

              <div className="p-3 rounded-xl bg-cyan-950/60 border border-cyan-500/20 text-xs text-cyan-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0 text-cyan-400" />
                <span>Estimated Impact: Over {(submittedCommitment.amount || 25) * 480} Liters of purified drinking water annually!</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href);
                  alert('Campaign link copied to clipboard! Share with your network.');
                }}
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Campaign</span>
              </button>

              <button
                onClick={() => setSubmittedCommitment(null)}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
