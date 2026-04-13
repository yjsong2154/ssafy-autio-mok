// ── DAW Timeline 핵심 타입 정의 ──

/** 개별 클립 (오디오 or 비디오) */
export interface Clip {
  id: string;
  name: string;
  startTime: number;   // 초 단위 (타임라인 위 시작점)
  duration: number;    // 초 단위 (클립 길이)
  color: string;       // 클립 테마 색상 (rgba or hex)
  /** 오디오 파일 URL (웨이브폼 추출용) */
  audioSrc?: string;
  /** 레거시: 하드코딩 웨이브폼 SVG path */
  waveformPath?: string;
}

/** 트랙 타입 */
export type TrackType = 'video' | 'audio';

/** 개별 트랙 */
export interface Track {
  id: string;
  name: string;
  type: TrackType;
  color: string;       // 트랙 테마 색상
  io: string;          // I/O 라벨
  clips: Clip[];
  subTracks?: Track[];
  /** 비디오 트랙 전용: 프레임 추출할 비디오 소스 URL */
  videoSrc?: string;
}

/** 타임라인 전역 상태 */
export interface TimelineState {
  // ── 시간 축 ──
  pixelsPerSecond: number;
  scrollX: number;
  duration: number;        // 전체 타임라인 길이 (초)

  // ── 플레이헤드 ──
  playheadTime: number;    // 현재 재생 위치 (초)
  isPlaying: boolean;

  // ── 트랙 데이터 ──
  tracks: Track[];

  // ── 뷰포트 ──
  trackHeight: number;

  // ── 액션 ──
  setPlayheadTime: (time: number) => void;
  setIsPlaying: (playing: boolean) => void;
  setPixelsPerSecond: (pps: number) => void;
  setScrollX: (x: number) => void;
}
