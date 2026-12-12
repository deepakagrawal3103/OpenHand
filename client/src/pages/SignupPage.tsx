import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BrandMark } from '../components/ui/BrandMark';
import { ArrowRight, ShieldCheck, Mail, Lock, User, Phone } from 'lucide-react';

export const SignupPage: React.FC = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<'form' | 'verify'>('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'USER' | 'HELPER'>('USER');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await signup({ name, email, password, role, city: 'Indore', phone });
      navigate('/onboarding/role', { replace: true });
    } catch (err: any) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'verify') {
    return (
      <div className="min-h-screen bg-[#F5F2EC] flex items-center justify-center p-4 text-[#242923]">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
            <Mail className="w-8 h-8 text-emerald-600" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-slate-900">Check your email</h1>
            <p className="text-sm text-slate-500">
              We've sent a verification link to <strong className="text-slate-700">{email}</strong>.
              Click the link in the email to activate your account.
            </p>
          </div>
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 text-left space-y-1">
            <div className="font-semibold">Didn't receive it?</div>
            <div>Check your spam folder. The link expires in 24 hours.</div>
          </div>
          <button
            onClick={() => navigate('/onboarding/role')}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-colors"
          >
            Continue to Setup →
          </button>
          <p className="text-xs text-slate-400">You can verify your email later from your profile settings.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F2EC] flex items-center justify-center p-4 text-[#242923] sm:p-8">
      <div className="w-full max-w-5xl bg-white border border-[#DEDCD4] overflow-hidden grid grid-cols-1 lg:min-h-[650px] lg:grid-cols-[0.9fr_1.1fr]">

        {/* Left — Brand Panel */}
        <div className="lg:col-span-1 bg-[#EAE8DF] p-6 sm:p-10 lg:p-12 flex flex-col justify-between text-[#242923]">
          <div className="space-y-6">
            <Link to="/" className="inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35664D]">
              <BrandMark />
              <div>
                <div className="font-semibold tracking-tight text-[#242923]">OpenHand</div>
                <div className="mt-0.5 text-xs text-[#626A61]">Indore community</div>
              </div>
            </Link>

            <div className="space-y-3 pt-4 mt-6 lg:mt-12 max-w-sm">
              <h2 className="text-3xl sm:text-4xl font-semibold leading-tight tracking-tight">
                Join Indore's trusted civic community
              </h2>
              <p className="text-sm sm:text-base text-[#5D625B] leading-relaxed">
                Connect with verified NGOs, local technicians, and neighbors — zero commission, direct contact.
              </p>
            </div>

            <div className="space-y-3 mt-8">
              {[
                { label: 'Create your account', done: false },
                { label: 'Your account is ready', done: false },
                { label: 'Complete your profile', done: false },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-6 h-6 flex items-center justify-center text-xs font-semibold border ${
                    i === 0 ? 'bg-[#35664D] border-[#35664D] text-white' : 'border-[#C8C7BE] text-[#73796F]'
                  }`}>
                    {i + 1}
                  </div>
                  <span className={`text-sm ${ i === 0 ? 'text-[#303A32] font-semibold' : 'text-[#73796F]' }`}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#71776E] mt-8 lg:mt-10">
            <ShieldCheck className="w-4 h-4 text-[#35664D]" />
            <span>Free forever • No commission • Your data stays private</span>
          </div>
        </div>

        {/* Right — Form */}
        <div className="lg:col-span-1 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.13em] text-[#73796F]">Your account</p>
              <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#242923]">Create an account</h1>
              <p className="mt-2 text-sm leading-6 text-[#656B64]">Choose how you’d like to take part in your community.</p>
            </div>

            {error && (
              <div className="border border-[#E5B9B5] bg-[#FBF0EE] px-3.5 py-3 text-sm text-[#8B342E]" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="mb-1.5 block text-sm font-medium text-[#3B413A]">Full name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#7B8278] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Your full name"
                    className="min-h-12 w-full border border-[#CBCDC4] bg-white pl-10 pr-3.5 text-sm text-[#242923] placeholder:text-[#8A8F88] focus:border-[#35664D] focus:outline-none focus:ring-2 focus:ring-[#35664D]/15"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="mb-1.5 block text-sm font-medium text-[#3B413A]">Email address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#7B8278] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="name@email.com"
                    className="min-h-12 w-full border border-[#CBCDC4] bg-white pl-10 pr-3.5 text-sm text-[#242923] placeholder:text-[#8A8F88] focus:border-[#35664D] focus:outline-none focus:ring-2 focus:ring-[#35664D]/15"
                    required
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="mb-1.5 block text-sm font-medium text-[#3B413A]">
                  Mobile Number <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#7B8278] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+91 98260 XXXXX"
                    className="min-h-12 w-full border border-[#CBCDC4] bg-white pl-10 pr-3.5 text-sm text-[#242923] placeholder:text-[#8A8F88] focus:border-[#35664D] focus:outline-none focus:ring-2 focus:ring-[#35664D]/15"
                    required
                  />
                </div>
                <p className="mt-1 text-xs text-[#73796F]">Used for community contact and alerts.</p>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="mb-1.5 block text-sm font-medium text-[#3B413A]">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#7B8278] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    minLength={8}
                    className="min-h-12 w-full border border-[#CBCDC4] bg-white pl-10 pr-3.5 text-sm text-[#242923] placeholder:text-[#8A8F88] focus:border-[#35664D] focus:outline-none focus:ring-2 focus:ring-[#35664D]/15"
                    required
                  />
                </div>
              </div>

              {/* Role Selection */}
              <div className="space-y-1.5">
                <label className="mb-1.5 block text-sm font-medium text-[#3B413A]">I’d like to</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole('USER')}
                    className={`min-h-[76px] p-4 border text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35664D] ${
                      role === 'USER'
                        ? 'bg-[#F1F5EF] border-[#78917D] text-[#303A32] font-semibold'
                        : 'bg-white border-[#D6D8D0] text-[#656B64] hover:bg-[#F7F8F4]'
                    }`}
                  >
                    <div className="font-semibold">Get help / Donate</div>
                    <div className="text-xs mt-1 text-[#73796F]">Community member</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('HELPER')}
                    className={`min-h-[76px] p-4 border text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35664D] ${
                      role === 'HELPER'
                        ? 'bg-[#F1F5EF] border-[#78917D] text-[#303A32] font-semibold'
                        : 'bg-white border-[#D6D8D0] text-[#656B64] hover:bg-[#F7F8F4]'
                    }`}
                  >
                    <div className="font-semibold">Volunteer / Help</div>
                    <div className="text-xs mt-1 text-[#73796F]">Active helper</div>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#35664D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#294F3B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35664D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Creating account...' : 'Create Account'}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            <div className="text-center">
              <p className="text-sm leading-6 text-[#656B64]">
                Already have an account?{' '}
                <Link to="/login" className="font-semibold text-[#35664D] hover:underline">Sign in</Link>
              </p>
            </div>

            <div className="border-t border-[#E5E4DE] pt-5">
              <p className="text-sm leading-6 text-[#656B64]">
                Registering an organization or trade?{' '}
                <Link to="/create-id" className="font-semibold text-[#35664D] hover:underline">Create an OpenHand ID</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
