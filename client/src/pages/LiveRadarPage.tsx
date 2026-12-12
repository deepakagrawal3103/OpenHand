import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { getSocket } from '../services/socket';
import {
  Radio,
  Activity,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Layers,
  ArrowRight,
  MapPin,
  ExternalLink,
  Plus,
} from 'lucide-react';

export const LiveRadarPage: React.FC = () => {
  const [liveData, setLiveData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedPin, setSelectedPin] = useState<any>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const fetchLive = async () => {
    try {
      const data = await api.getLiveData();
      setLiveData(data);
      if (data.requests && data.requests.length > 0) {
        setSelectedPin(data.requests[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLive();

    const socket = getSocket();
    socket.emit('join:live');

    const handleNewRequest = () => {
      fetchLive();
    };

    socket.on('live:request_created', handleNewRequest);
    socket.on('task:updated', handleNewRequest);

    return () => {
      socket.off('live:request_created', handleNewRequest);
      socket.off('task:updated', handleNewRequest);
    };
  }, []);

  // Radar Animation Loop on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(cx, cy) - 40;

      // Draw Grid lines
      ctx.strokeStyle = 'rgba(100, 110, 96, 0.14)';
      ctx.lineWidth = 1;
      const step = 40;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Concentric circles
      for (let i = 1; i <= 5; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (radius / 5) * i, 0, Math.PI * 2);
        ctx.strokeStyle = i === 5 ? 'rgba(53, 102, 77, 0.28)' : 'rgba(53, 102, 77, 0.12)';
        ctx.stroke();
      }

      // Compass axes
      ctx.beginPath();
      ctx.moveTo(cx, 20);
      ctx.lineTo(cx, h - 20);
      ctx.moveTo(20, cy);
      ctx.lineTo(w - 20, cy);
      ctx.strokeStyle = 'rgba(53, 102, 77, 0.16)';
      ctx.stroke();

      // Sweeping Beam
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, angle, angle + 0.4);
      ctx.closePath();
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, 'rgba(53, 102, 77, 0.12)');
      grad.addColorStop(1, 'rgba(53, 102, 77, 0.0)');
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + radius * Math.cos(angle + 0.4), cy + radius * Math.sin(angle + 0.4));
      ctx.strokeStyle = 'rgba(53, 102, 77, 0.42)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // Center node (SGSITS Indore coordinates)
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#35664D';
      ctx.fill();

      angle += 0.015;
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="bg-[#F5F2EC] min-h-screen text-[#242923] flex flex-col font-sans">
      {/* Top Ticker & Metric Strip */}
      <div className="bg-[#F5F2EC] border-b border-[#DEDCD4] px-5 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-[#35664D] text-xs font-semibold uppercase tracking-wider">
              <Radio className="w-4 h-4" />
              <span>Live community activity</span>
            </div>
            <span className="text-sm text-[#73796F] hidden sm:inline">
              ● Grid: 22.7196° N, 75.8577° E
            </span>
          </div>

          {/* Metric Counters */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <div>
              <span className="text-[#35664D] font-semibold">
                {liveData?.counters?.activeRequests ?? liveData?.requests?.length ?? 0}
              </span>
              <span className="text-[#73796F] ml-1">Active requests</span>
            </div>
            <div className="text-[#C4C3B9]">•</div>
            <div>
              <span className="text-[#35664D] font-semibold">
                {liveData?.counters?.helpersOnline ?? 0}
              </span>
              <span className="text-[#73796F] ml-1">Helpers online</span>
            </div>
            <div className="text-[#C4C3B9]">•</div>
            <div>
              <span className="text-[#35664D] font-semibold">
                {liveData?.counters?.problemsSolved ?? 0}
              </span>
              <span className="text-[#73796F] ml-1">Resolved</span>
            </div>
            <div className="text-[#C4C3B9]">•</div>
            <div>
              <span className="text-[#35664D] font-semibold">₹0</span>
              <span className="text-[#73796F] ml-1">Fee</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Radar Viewport */}
      <div className="flex-1 flex flex-col lg:flex-row relative overflow-hidden">
        {/* Left: Canvas Interactive Radar Map */}
        <div className="flex-1 relative min-h-[300px] sm:min-h-[420px] lg:min-h-[500px] flex items-center justify-center p-2 sm:p-4 bg-[#F5F2EC]">
          <canvas
            ref={canvasRef}
            width={800}
            height={560}
            className="w-full h-full max-h-[420px] sm:max-h-[560px] lg:max-h-[640px] object-contain"
          />

          {/* Overlay Markers according to TRD 12.3:
              red = REPORT/urgent; amber = active; blue = offer; green = resolved */}
          {liveData?.requests?.map((req: any, index: number) => {
            // Place nodes around center for Indore demo map visual
            const offsetAngles = [0.4, 1.8, 3.2, 4.5, 5.7];
            const dists = [90, 150, 120, 180, 110];
            const ang = offsetAngles[index % offsetAngles.length];
            const dist = dists[index % dists.length];

            const isSelected = selectedPin?.id === req.id;

            let markerColor = 'bg-[#C8943E] border-[#F4E3C4]';
            if (req.type === 'REPORT' || req.urgency === 'HIGH' || req.urgency === 'CRITICAL') {
              markerColor = 'bg-[#A44E42] border-[#E9C7C1]';
            } else if (req.status === 'RESOLVED') {
              markerColor = 'bg-[#73906F] border-[#D8E0D6]';
            } else if (req.type === 'GIVE' || req.type === 'SERVICE') {
              markerColor = 'bg-[#6A8292] border-[#D7E1E7]';
            }

            return (
              <div
                key={req.id}
                onClick={() => setSelectedPin(req)}
                className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 group transition-all"
                style={{
                  top: `calc(50% + ${Math.sin(ang) * dist}px)`,
                  left: `calc(50% + ${Math.cos(ang) * dist}px)`,
                }}
              >
                <div className="relative">
                  <span
                    className={`block w-4 h-4 rounded-full border-2 ${markerColor} ${
                      isSelected ? 'ring-4 ring-[#B9CBB7] scale-125' : ''
                    }`}
                  />
                  {req.type === 'REPORT' && (
                    <span className="absolute -inset-1 rounded-full bg-[#A44E42]/25 animate-ping" />
                  )}
                </div>

                {/* Tooltip on Hover */}
                <div className="absolute left-6 top-0 hidden group-hover:block z-30 bg-white px-3 py-2 text-xs whitespace-nowrap border border-[#DEDCD4]">
                  <div className="font-semibold text-[#242923]">{req.title}</div>
                  <div className="text-[#73796F] text-xs">{req.locationText}</div>
                </div>
              </div>
            );
          })}

          {/* Quick Filter Legend in Bottom Left */}
          <div className="absolute bottom-4 left-4 bg-white/95 p-3 border border-[#DEDCD4] text-xs space-y-1.5 text-[#455347]">
            <div className="text-[#73796F] uppercase text-[10px] font-semibold tracking-wider">Map key</div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#A44E42]" />
              <span>REPORT / Urgent</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#C8943E]" />
              <span>Active Dispatches</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#6A8292]" />
              <span>GIVE / SERVICE Offers</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#73906F]" />
              <span>Verified Resolutions</span>
            </div>
          </div>
        </div>

        {/* Right: Live Activity Stream & Node Inspector Panel */}
        <div className="w-full lg:w-96 bg-white border-t lg:border-t-0 lg:border-l border-[#DEDCD4] p-3.5 sm:p-5 pb-20 lg:pb-5 flex flex-col justify-between space-y-4 sm:space-y-6">
          {/* Selected Node Details */}
          {selectedPin && (
            <div className="bg-[#F7F8F4] border border-[#D8E0D6] p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="px-2 py-1 bg-[#EAE8DF] text-[#35664D] font-semibold uppercase">
                  {selectedPin.type}
                </span>
                <span className="text-[#73796F]">{selectedPin.status}</span>
              </div>

              <h4 className="text-base font-semibold text-[#242923]">
                {selectedPin.title}
              </h4>

              <div className="text-sm text-[#656B64] space-y-1">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#35664D]" />
                  <span>{selectedPin.locationText}</span>
                </div>
                <div>Impact: {selectedPin.affectedCount} individuals</div>
              </div>

              <div className="pt-2 border-t border-[#DEDCD4] flex items-center justify-between">
                <Link
                  to={`/app/matches/${selectedPin.id}`}
                  className="text-sm font-semibold text-[#35664D] hover:underline flex items-center gap-1"
                >
                  <span>Inspect Matches & Triage</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* Live Activity Stream */}
          <div className="flex-1 space-y-3 overflow-y-auto">
            <div className="text-xs uppercase tracking-wider text-[#73796F] flex items-center justify-between">
              <span>COMMUNITY ACTIVITY FEED</span>
              <span className="text-[#35664D] font-semibold">REALTIME</span>
            </div>

            <div className="space-y-2.5 text-sm">
              {liveData?.ticker && liveData.ticker.length > 0 ? (
                liveData.ticker.map((item: any, i: number) => (
                  <div
                    key={i}
                    className="bg-white border border-[#DEDCD4] p-3 space-y-1"
                  >
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-[#35664D] font-semibold">● {item.location}</span>
                      <span className="text-[#73796F]">{item.timeAgo}</span>
                    </div>
                    <p className="text-[#455347] text-sm leading-snug">
                      {item.text}
                    </p>
                  </div>
                ))
              ) : (
                <div className="p-4 border border-[#DEDCD4] text-[#73796F] text-center text-sm">
                  No recent activity logged yet.
                </div>
              )}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-[#DEDCD4] flex items-center gap-2">
            <Link
              to="/app/create"
              className="flex-1 min-h-10 py-2 px-3 text-sm font-semibold text-center bg-[#35664D] hover:bg-[#294F3B] text-white transition-colors"
            >
              Report Local Incident
            </Link>
            <Link
              to="/explore"
              className="min-h-10 py-2 px-3 text-sm font-semibold bg-white hover:bg-[#F1F5EF] text-[#455347] border border-[#D6D8D0]"
            >
              Explore Feed
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
