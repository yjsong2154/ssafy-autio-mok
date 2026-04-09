import { create } from 'zustand';
import { TimelineState } from '@/components/editor/daw/types';
import { MOCK_TRACKS } from '@/components/editor/daw/mockData';

export const useTimelineStore = create<TimelineState>((set) => ({
  // ── 시간 축 ──
  pixelsPerSecond: 66.67,     // 100px = 1.5초 → ~66.67 px/sec (기존 100px 간격 유지)
  scrollX: 0,
  duration: 120,              // 2분

  // ── 플레이헤드 ──
  playheadTime: 0,
  isPlaying: false,

  // ── 트랙 데이터 ──
  tracks: MOCK_TRACKS,

  // ── 뷰포트 ──
  trackHeight: 96,

  // ── 액션 ──
  setPlayheadTime: (time) => set({ playheadTime: time }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setPixelsPerSecond: (pps) => set({ pixelsPerSecond: pps }),
  setScrollX: (x) => set({ scrollX: x }),
}));
