import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, RefreshCw, Search } from 'lucide-react';
import { api } from '../services/api';
import { CivicRequest } from '../types';
import { CommunityIcon } from '../components/ui/CommunityIcon';

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
});

const formatDate = (value?: string) => {
  if (!value) return 'Date unavailable';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Date unavailable' : dateFormatter.format(date);
};

const requestTypeLabel: Record<CivicRequest['type'], string> = {
  NEED: 'Looking for',
  GIVE: 'Offering',
  SERVICE: 'Service',
  REPORT: 'Request',
};

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [quickInput, setQuickInput] = useState('');
  const [requests, setRequests] = useState<CivicRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadRequests = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const data = await api.getRequests({ radiusKm: 25 });
      setRequests(Array.isArray(data) ? data.slice(0, 6) : []);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRequests();
  }, [loadRequests]);

  const handleQuickSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!quickInput.trim()) return;
    navigate('/app/create/details', { state: { initialText: quickInput.trim() } });
  };

  return (
    <div className="min-h-screen bg-[#F5F2EC] text-[#242923]">
      <section className="border-b border-[#DEDCD4]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <p className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#35664D]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Indore, Madhya Pradesh
            </p>
            <h1 className="max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
              Useful things happen when neighbours connect.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#5D625B] sm:text-lg">
              Find an item, ask for help, or offer what you know. OpenHand connects local requests with people nearby.
            </p>

            <form onSubmit={handleQuickSubmit} className="mt-7 flex max-w-xl flex-col gap-2 sm:flex-row">
              <label htmlFor="quick-request" className="sr-only">What do you need?</label>
              <input
                id="quick-request"
                value={quickInput}
                onChange={(event) => setQuickInput(event.target.value)}
                placeholder="What do you need help with?"
                className="min-h-12 min-w-0 flex-1 rounded-md border border-[#BFC4BA] bg-white px-4 text-sm text-[#242923] placeholder:text-[#777D75] focus:border-[#35664D] focus:outline-none focus:ring-2 focus:ring-[#35664D]/20"
              />
              <button
                type="submit"
                disabled={!quickInput.trim()}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#35664D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#294F3B] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35664D]"
              >
                Post a request <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/marketplace"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold text-[#35664D] transition-colors hover:bg-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35664D]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                Browse the marketplace
              </Link>
              <Link
                to="/explore"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold text-[#35664D] transition-colors hover:bg-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35664D]"
              >
                Browse community requests <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="border-l-2 border-[#A9B9A8] pl-6 sm:pl-8 lg:ml-auto lg:max-w-md">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#657064]">Start with what you need</p>
            <div className="mt-5 space-y-5">
              <Link to="/marketplace" className="group flex items-start gap-4">
              <CommunityIcon kind="marketplace" className="mt-0.5 h-6 w-6 shrink-0 text-[#35664D]" />
                <span>
                  <span className="block font-semibold group-hover:text-[#35664D]">Borrow, buy, or give</span>
                  <span className="mt-1 block text-sm leading-5 text-[#656B64]">Browse useful items shared around your area.</span>
                </span>
              </Link>
              <Link to="/donate" className="group flex items-start gap-4">
              <CommunityIcon kind="giving" className="mt-0.5 h-6 w-6 shrink-0 text-[#35664D]" />
                <span>
                  <span className="block font-semibold group-hover:text-[#35664D]">Give to a local shelter</span>
                  <span className="mt-1 block text-sm leading-5 text-[#656B64]">See donation needs and food rescue listings.</span>
                </span>
              </Link>
              <Link to="/services" className="group flex items-start gap-4">
              <CommunityIcon kind="repair" className="mt-0.5 h-6 w-6 shrink-0 text-[#35664D]" />
                <span>
                  <span className="block font-semibold group-hover:text-[#35664D]">Find a local service</span>
                  <span className="mt-1 block text-sm leading-5 text-[#656B64]">Connect with a nearby technician for a repair.</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="requests-heading" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="flex flex-col gap-4 border-b border-[#DEDCD4] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#35664D]">From the community</p>
            <h2 id="requests-heading" className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Recent community requests</h2>
            <p className="mt-2 text-sm text-[#656B64]">Listings shared through OpenHand.</p>
          </div>
          <Link to="/explore" className="inline-flex items-center gap-2 text-sm font-semibold text-[#35664D] hover:text-[#294F3B]">
            Browse requests <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {loading ? (
          <div className="py-12 text-sm text-[#656B64]" role="status">Loading nearby requests…</div>
        ) : error ? (
          <div className="flex flex-col items-start gap-3 py-10" role="alert">
            <p className="text-sm text-[#565D55]">Requests couldn’t be loaded right now.</p>
            <button type="button" onClick={() => void loadRequests()} className="inline-flex items-center gap-2 text-sm font-semibold text-[#35664D] hover:text-[#294F3B]">
              <RefreshCw className="h-4 w-4" aria-hidden="true" /> Try again
            </button>
          </div>
        ) : requests.length === 0 ? (
          <div className="py-10">
            <p className="font-medium">No requests to show yet.</p>
            <p className="mt-1 text-sm text-[#656B64]">Be the first to post something your neighbourhood needs.</p>
            <Link to="/app/create" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#35664D] hover:text-[#294F3B]">
              Post a request <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-[#DEDCD4]">
            {requests.map((request) => (
              <li key={request.id}>
                <Link to={`/app/request/${request.id}`} className="group grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#526653]">
                      <span>{requestTypeLabel[request.type] ?? 'Request'}</span>
                      {request.category && <span className="text-[#777D75]">· {request.category.replaceAll('_', ' ').toLowerCase()}</span>}
                    </span>
                    <span className="mt-1 block truncate text-base font-semibold text-[#292F29] group-hover:text-[#35664D]">{request.title || 'Title unavailable'}</span>
                    <span className="mt-1 flex items-center gap-1 text-sm text-[#656B64]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{request.locationText || 'Location not provided'}</span>
                    </span>
                  </span>
                  <span className="flex items-center justify-between gap-4 text-xs text-[#777D75] sm:justify-end">
                    <span>{formatDate(request.createdAt)}</span>
                    <ArrowRight className="h-4 w-4 text-[#718073] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="border-t border-[#DEDCD4] bg-[#EAE8DF]">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <div>
            <h2 className="text-lg font-semibold">Share your skills or shelter’s needs</h2>
            <p className="mt-1 text-sm text-[#656B64]">Create a profile to receive relevant local matches.</p>
          </div>
          <Link to="/create-id" className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-md border border-[#9DA99B] px-4 text-sm font-semibold text-[#304A38] hover:bg-white/60 sm:self-auto">
            Create a community ID <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
};
