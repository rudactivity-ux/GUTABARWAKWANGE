/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { AudioBibleTrack } from '../types';
import {
  Headphones,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Clock,
  RotateCcw,
  BookOpen,
  Sparkles
} from 'lucide-react';

export const AudioBible: React.FC = () => {
  const {
    audioTracks,
    activeAudioTrack,
    setActiveAudioTrack,
    isPlayingAudio,
    setIsPlayingAudio,
    setCurrentView,
    setSelectedVerseForReader
  } = useApp();

  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [progress, setProgress] = useState<number>(30); // percentage
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(68);

  const currentTrack = activeAudioTrack || audioTracks[0];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlayingAudio) {
      timer = setInterval(() => {
        setProgress(prev => (prev >= 100 ? 0 : prev + 1));
        setCurrentTimeSec(prev => (prev >= currentTrack.durationSeconds ? 0 : prev + 1));
      }, 1000 / playbackSpeed);
    }
    return () => clearInterval(timer);
  }, [isPlayingAudio, playbackSpeed, currentTrack]);

  const handleNext = () => {
    const currentIndex = audioTracks.findIndex(t => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % audioTracks.length;
    setActiveAudioTrack(audioTracks[nextIndex]);
    setProgress(0);
    setCurrentTimeSec(0);
  };

  const handlePrev = () => {
    const currentIndex = audioTracks.findIndex(t => t.id === currentTrack.id);
    const prevIndex = (currentIndex - 1 + audioTracks.length) % audioTracks.length;
    setActiveAudioTrack(audioTracks[prevIndex]);
    setProgress(0);
    setCurrentTimeSec(0);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#123A73] via-[#0E2C58] to-[#1E4D8C] rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-amber-500/20 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
          <Headphones className="h-4 w-4" />
          <span>Bibiliya Yera mu Majwi (Audio Bible)</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold font-serif">
          Umva Ijambo ry'Imana Aho Uri Hose
        </h1>
        <p className="text-xs sm:text-sm text-slate-200 max-w-2xl">
          Umva ibitabo n'ibice bya Bibiliya mu rurimi rw'Ikinyarwanda, mu modoka, mu rugo cyangwa mu myitozo.
        </p>
      </div>

      {/* Main Big Player Card */}
      <div className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#0A182E] border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-8 text-center">
        {/* Album Artwork Simulation */}
        <div className="mx-auto w-44 h-44 sm:w-56 sm:h-56 rounded-3xl bg-gradient-to-br from-[#123A73] to-[#D4AF37] p-1 shadow-2xl flex items-center justify-center">
          <div className="w-full h-full bg-[#07111F] rounded-[22px] flex flex-col items-center justify-center text-amber-400 p-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-amber-400/5 blur-xl"></div>
            <Headphones className={`h-16 w-16 mb-2 ${isPlayingAudio ? 'animate-bounce text-amber-400' : 'text-amber-500/60'}`} />
            <span className="font-serif font-black text-lg tracking-tight text-white">
              {currentTrack.bookNameRw}
            </span>
            <span className="text-xs text-amber-300">Igice cya {currentTrack.chapter}</span>
          </div>
        </div>

        {/* Track Title Info */}
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            {currentTrack.bookNameRw} — Igice cya {currentTrack.chapter}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {currentTrack.bookNameEn} • Umusomyi: <span className="font-semibold text-[#123A73] dark:text-amber-400">{currentTrack.narrator}</span>
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2 max-w-xl mx-auto">
          <div
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const newPct = (clickX / rect.width) * 100;
              setProgress(newPct);
              setCurrentTimeSec((newPct / 100) * currentTrack.durationSeconds);
            }}
            className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 cursor-pointer overflow-hidden relative"
          >
            <div
              className="h-full bg-gradient-to-r from-[#123A73] to-[#D4AF37] dark:from-amber-500 dark:to-amber-300 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>{formatTime(currentTimeSec)}</span>
            <span>{formatTime(currentTrack.durationSeconds)}</span>
          </div>
        </div>

        {/* Audio Controls */}
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          {/* Speed Selector */}
          <button
            id="audio-speed-btn"
            onClick={() => {
              const speeds = [0.75, 1, 1.25, 1.5];
              const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
              setPlaybackSpeed(speeds[nextIdx]);
            }}
            className="px-3 py-1 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          >
            {playbackSpeed}x
          </button>

          {/* Previous Track */}
          <button
            id="audio-prev-track-btn"
            onClick={handlePrev}
            className="p-3 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
          >
            <SkipBack className="h-6 w-6" />
          </button>

          {/* Play / Pause Main Button */}
          <button
            id="audio-main-play-pause-btn"
            onClick={() => setIsPlayingAudio(!isPlayingAudio)}
            className="p-5 rounded-full bg-[#123A73] text-white hover:bg-[#0A2246] dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300 shadow-2xl transition-transform hover:scale-105 active:scale-95"
          >
            {isPlayingAudio ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7 fill-current ml-1" />}
          </button>

          {/* Next Track */}
          <button
            id="audio-next-track-btn"
            onClick={handleNext}
            className="p-3 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
          >
            <SkipForward className="h-6 w-6" />
          </button>

          {/* Mute Toggle */}
          <button
            id="audio-mute-toggle-btn"
            onClick={() => setIsMuted(!isMuted)}
            className="p-3 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
          >
            {isMuted ? <VolumeX className="h-5 w-5 text-red-500" /> : <Volume2 className="h-5 w-5" />}
          </button>
        </div>

        {/* Action to switch to text Bible reader */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-center">
          <button
            id="audio-switch-to-reader-btn"
            onClick={() => {
              setSelectedVerseForReader({ bookId: currentTrack.bookId, chapter: currentTrack.chapter });
              setCurrentView('bible');
            }}
            className="text-xs font-bold text-[#123A73] dark:text-amber-400 hover:underline flex items-center gap-1.5"
          >
            <BookOpen className="h-4 w-4" />
            <span>Soma inyandiko y'iki gice muri Bibiliya Yera →</span>
          </button>
        </div>
      </div>

      {/* Track Playlist */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#0A182E] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
          Urutonde rw'Ibice by'Amajwi (Playlist)
        </h3>

        <div className="space-y-2">
          {audioTracks.map((track) => {
            const isSelected = track.id === currentTrack.id;
            return (
              <div
                key={track.id}
                id={`playlist-item-${track.id}`}
                onClick={() => {
                  setActiveAudioTrack(track);
                  setIsPlayingAudio(true);
                }}
                className={`p-3.5 rounded-2xl flex items-center justify-between cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/40 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>
                    {isSelected && isPlayingAudio ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                      {track.bookNameRw} — Igice cya {track.chapter}
                    </h4>
                    <span className="text-[10px] text-slate-400">{track.bookNameEn} • {track.narrator}</span>
                  </div>
                </div>

                <span className="text-xs font-mono text-slate-400">
                  {formatTime(track.durationSeconds)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
