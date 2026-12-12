import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Lock, Mail } from 'lucide-react';
import { BrandMark } from '../components/ui/BrandMark';
import { useAuth } from '../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { login, switchPersona } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
      navigate('/app');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handlePersonaLogin = async (persona: 'priya' | 'aarav') => {
    setLoading(true);
    setError(null);
    try {
      await switchPersona(persona);
      navigate(persona === 'aarav' ? '/helper' : '/app');
    } catch (err: any) {
      setError(err.message || 'Could not open this demo account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F2EC] px-4 py-8 text-[#242923] sm:px-8 sm:py-12">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden border border-[#DEDCD4] bg-white lg:min-h-[650px] lg:grid-cols-[0.9fr_1.1fr]">
        <section className="flex flex-col justify-between bg-[#EAE8DF] p-6 sm:p-10 lg:p-12">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35664D]">
              <BrandMark />
              <span>
                <span className="block text-base font-semibold tracking-tight">OpenHand</span>
                <span className="mt-0.5 block text-xs text-[#626A61]">Indore community</span>
              </span>
            </Link>

            <div className="mt-12 max-w-sm sm:mt-20">
              <p className="text-sm font-semibold text-[#35664D]">Welcome back</p>
              <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Pick up where your neighbourhood left off.
              </h1>
              <p className="mt-4 text-sm leading-6 text-[#5D625B] sm:text-base">
                Sign in to follow a request, coordinate a handoff, or manage the help you offer.
              </p>
            </div>
          </div>

          <nav aria-label="OpenHand sections" className="mt-10 border-t border-[#D2D0C7] pt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#71776E]">Explore OpenHand</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-[#3E5946]">
              <Link className="hover:underline" to="/marketplace">Marketplace</Link>
              <Link className="hover:underline" to="/donate">Donations</Link>
              <Link className="hover:underline" to="/services">Local services</Link>
            </div>
          </nav>
        </section>

        <section className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          <div className="mx-auto w-full max-w-md">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.13em] text-[#73796F]">Your account</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Sign in to OpenHand</h2>
              <p className="mt-2 text-sm leading-6 text-[#656B64]">Use your email and password, or try a demo account.</p>
            </div>

            <div className="mt-7">
              <p className="mb-3 text-sm font-semibold">Try a demo account</p>
              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => void handlePersonaLogin('priya')}
                  disabled={loading}
                  className="min-h-[76px] border border-[#D6D8D0] px-4 py-3 text-left transition-colors hover:border-[#78917D] hover:bg-[#F7F8F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35664D] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="block text-sm font-semibold">Priya Sharma</span>
                  <span className="mt-1 block text-xs text-[#656B64]">Student · requester</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handlePersonaLogin('aarav')}
                  disabled={loading}
                  className="min-h-[76px] border border-[#D6D8D0] px-4 py-3 text-left transition-colors hover:border-[#78917D] hover:bg-[#F7F8F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35664D] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="block text-sm font-semibold">Aarav Patel</span>
                  <span className="mt-1 block text-xs text-[#656B64]">Hardware helper</span>
                </button>
              </div>
            </div>

            <div className="my-6 flex items-center gap-3" aria-hidden="true">
              <span className="h-px flex-1 bg-[#E2E2DC]" />
              <span className="text-xs text-[#777D75]">or use your email</span>
              <span className="h-px flex-1 bg-[#E2E2DC]" />
            </div>

            {error && (
              <div className="mb-5 border border-[#E5B9B5] bg-[#FBF0EE] px-3.5 py-3 text-sm text-[#8B342E]" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-[#3B413A]">Email address</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B8278]" aria-hidden="true" />
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="name@example.com"
                    className="min-h-12 w-full border border-[#CBCDC4] bg-white pl-10 pr-3.5 text-sm text-[#242923] placeholder:text-[#8A8F88] focus:border-[#35664D] focus:outline-none focus:ring-2 focus:ring-[#35664D]/15"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-[#3B413A]">Password</label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B8278]" aria-hidden="true" />
                  <input
                    id="login-password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="min-h-12 w-full border border-[#CBCDC4] bg-white pl-10 pr-3.5 text-sm text-[#242923] placeholder:text-[#8A8F88] focus:border-[#35664D] focus:outline-none focus:ring-2 focus:ring-[#35664D]/15"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#35664D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#294F3B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35664D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Signing in…' : 'Sign in'}
                {!loading && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
              </button>
            </form>

            <p className="mt-7 border-t border-[#E5E4DE] pt-5 text-sm leading-6 text-[#656B64]">
              Need a community profile?{' '}
              <Link to="/create-id" className="font-semibold text-[#35664D] hover:underline">Create an OpenHand ID</Link>
              <span className="mx-1">or</span>
              <Link to="/signup" className="font-semibold text-[#35664D] hover:underline">sign up</Link>.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};
