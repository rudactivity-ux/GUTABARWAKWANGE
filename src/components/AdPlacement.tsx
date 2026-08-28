/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { AdPlacement as AdPlacementType, AdItem } from '../types';
import { ExternalLink, Phone, Sparkles, Megaphone } from 'lucide-react';

interface AdPlacementProps {
  placement: AdPlacementType;
  className?: string;
}

export const AdPlacement: React.FC<AdPlacementProps> = ({ placement, className = '' }) => {
  const { ads, incrementAdClicks } = useApp();

  const activeAds = (ads || []).filter(
    (a) => a.isActive && (a.placement === placement || a.placement === 'BANNER')
  );

  if (activeAds.length === 0) return null;

  // Pick the first matching ad or rotate
  const ad: AdItem = activeAds[0];

  const handleAdClick = () => {
    incrementAdClicks(ad.id);
  };

  if (placement === 'BANNER') {
    return (
      <div
        className={`w-full overflow-hidden rounded-2xl bg-gradient-to-r from-[#07111F] via-[#123A73] to-[#0A2246] border border-amber-400/30 shadow-lg text-white ${className}`}
      >
        <div className="flex flex-col sm:flex-row items-center justify-between p-4 gap-4">
          <div className="flex items-center gap-3">
            <img
              src={ad.imageUrl}
              alt={ad.title}
              className="h-16 w-24 rounded-xl object-cover border border-amber-400/40 shadow-sm shrink-0"
            />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-amber-400 text-slate-950 flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  <span>{ad.badgeText || 'ITANGAZO'}</span>
                </span>
                <span className="text-[10px] text-amber-200/80 font-medium">
                  {ad.sponsorName}
                </span>
              </div>
              <h4 className="text-sm font-bold text-white line-clamp-1">{ad.title}</h4>
              <p className="text-xs text-slate-300 line-clamp-1">{ad.description}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
            {ad.phoneNumber && (
              <a
                href={`tel:${ad.phoneNumber}`}
                onClick={handleAdClick}
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <Phone className="h-3.5 w-3.5 text-amber-400" />
                <span>{ad.phoneNumber}</span>
              </a>
            )}
            {ad.linkUrl && (
              <a
                href={ad.linkUrl}
                target="_blank"
                rel="noreferrer"
                onClick={handleAdClick}
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-black transition-all flex items-center gap-1.5 shadow-md"
              >
                <span>Kanda Hano</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Feed / Bible / Sidebar Card layout
  return (
    <div
      className={`rounded-3xl bg-gradient-to-br from-amber-500/5 via-slate-50 to-amber-500/10 dark:from-[#0A182E] dark:via-[#0F223D] dark:to-[#07111F] border border-amber-400/30 dark:border-amber-400/20 p-5 shadow-sm space-y-3 ${className}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-amber-400 text-slate-950 flex items-center gap-1 shadow-sm">
            <Megaphone className="h-3 w-3" />
            <span>{ad.badgeText || 'ITANGAZO'}</span>
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">
            {ad.sponsorName}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        {ad.imageUrl && (
          <div className="rounded-2xl overflow-hidden max-h-56 w-full border border-amber-400/20 shadow-sm">
            <img
              src={ad.imageUrl}
              alt={ad.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}

        <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
          {ad.title}
        </h4>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {ad.description}
        </p>
      </div>

      <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-2 flex-wrap">
        {ad.phoneNumber && (
          <a
            href={`tel:${ad.phoneNumber}`}
            onClick={handleAdClick}
            className="text-xs font-bold text-[#123A73] dark:text-amber-400 flex items-center gap-1.5 hover:underline"
          >
            <Phone className="h-3.5 w-3.5 text-amber-500" />
            <span>{ad.phoneNumber}</span>
          </a>
        )}

        {ad.linkUrl && (
          <a
            href={ad.linkUrl}
            target="_blank"
            rel="noreferrer"
            onClick={handleAdClick}
            className="px-3.5 py-1.5 rounded-xl bg-[#123A73] dark:bg-amber-400 hover:bg-[#0c2954] dark:hover:bg-amber-500 text-white dark:text-slate-950 text-xs font-black transition-all flex items-center gap-1 shadow-sm ml-auto"
          >
            <span>Komeza</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
};
