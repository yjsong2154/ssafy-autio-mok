'use client';

import React from 'react';
import { Group, Rect, Text, Line } from 'react-konva';
import { Clip } from '../types';
import { useAudioWaveform } from '@/hooks/useAudioWaveform';

interface AudioClipProps {
  clip: Clip;
  trackHeight: number;
  pixelsPerSecond: number;
  scrollX: number;
}

const CLIP_PADDING = 8;
const LABEL_HEIGHT = 16;

/**
 * 개별 오디오 클립 — 배경 + 이름 + 실제 웨이브폼
 *
 * clip.audioSrc가 있으면 Web Audio API로 피크를 추출하여
 * 거울형(mirrored) 웨이브폼으로 렌더링합니다.
 * scrollX와 pixelsPerSecond에 반응하여 스크롤/줌이 적용됩니다.
 */
export function AudioClip({ clip, trackHeight, pixelsPerSecond, scrollX }: AudioClipProps) {
  const clipWidth = clip.duration * pixelsPerSecond;
  const clipX = clip.startTime * pixelsPerSecond - scrollX;
  const innerHeight = trackHeight - CLIP_PADDING * 2;

  // 웨이브폼 추출 (audioSrc가 있을 때만)
  const { waveform } = useAudioWaveform({
    src: clip.audioSrc || '',
    samplesCount: Math.max(50, Math.round(clipWidth / 2)),
  });

  const bgFill = hexToRgba(clip.color, 0.15);

  return (
    <Group x={clipX} y={CLIP_PADDING}>
      {/* 클립 배경 */}
      <Rect
        width={clipWidth}
        height={innerHeight}
        fill={bgFill}
        stroke={clip.color}
        strokeWidth={1}
        cornerRadius={2}
        shadowColor={clip.color}
        shadowBlur={5}
        shadowOpacity={0.2}
      />

      {/* 클립 이름 */}
      <Text
        x={4}
        y={4}
        text={clip.name}
        fontSize={9}
        fontStyle="bold"
        fill={clip.color}
        shadowColor={clip.color}
        shadowBlur={2}
      />

      {/* 웨이브폼 렌더링 */}
      {waveform ? (
        <WaveformDisplay
          peaks={waveform.peaks}
          width={clipWidth}
          height={innerHeight - LABEL_HEIGHT}
          offsetY={LABEL_HEIGHT}
          color={clip.color}
        />
      ) : clip.waveformPath ? (
        /* 레거시 fallback: SVG path */
        <Line
          points={parseSvgPathToPoints(clip.waveformPath, clipWidth, innerHeight - LABEL_HEIGHT)}
          stroke={clip.color}
          strokeWidth={1.5}
          opacity={0.6}
          y={LABEL_HEIGHT}
        />
      ) : null}
    </Group>
  );
}

// ═══════════════════════════════════════════════════════════
//  웨이브폼 디스플레이 (거울형)
// ═══════════════════════════════════════════════════════════

interface WaveformDisplayProps {
  peaks: number[];
  width: number;
  height: number;
  offsetY: number;
  color: string;
}

function WaveformDisplay({ peaks, width, height, offsetY, color }: WaveformDisplayProps) {
  if (peaks.length === 0) return null;

  const centerY = height / 2;
  const maxAmp = (height / 2) * 0.9; // 상하 약간 여백

  // 채워진 웨이브폼 (위+아래 경로를 하나의 폴리곤으로)
  const fillPoints: number[] = [];
  const stepWidth = width / peaks.length;

  // 위쪽 경로 (좌→우)
  for (let i = 0; i < peaks.length; i++) {
    const x = i * stepWidth;
    const y = centerY - peaks[i] * maxAmp;
    fillPoints.push(x, y);
  }

  // 아래쪽 경로 (우→좌, 거울)
  for (let i = peaks.length - 1; i >= 0; i--) {
    const x = i * stepWidth;
    const y = centerY + peaks[i] * maxAmp;
    fillPoints.push(x, y);
  }

  // 중심선 포인트
  const centerLinePoints = [0, centerY, width, centerY];

  return (
    <Group y={offsetY}>
      {/* 채워진 웨이브폼 */}
      <Line
        points={fillPoints}
        fill={hexToRgba(color, 0.3)}
        stroke={color}
        strokeWidth={0.5}
        opacity={0.8}
        closed={true}
      />
      {/* 중심선 */}
      <Line
        points={centerLinePoints}
        stroke={color}
        strokeWidth={0.5}
        opacity={0.2}
      />
    </Group>
  );
}

// ═══════════════════════════════════════════════════════════
//  유틸리티
// ═══════════════════════════════════════════════════════════

function hexToRgba(hex: string, alpha: number): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return `rgba(180,180,180,${alpha})`;
  const r = parseInt(result[1], 16);
  const g = parseInt(result[2], 16);
  const b = parseInt(result[3], 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** 레거시: 간단한 SVG path → Konva Line points 변환 (M/L 만 지원) */
function parseSvgPathToPoints(path: string, width: number, height: number): number[] {
  const points: number[] = [];
  const commands = path.match(/[ML]\s*[\d.]+\s*,\s*[\d.]+/gi);
  if (!commands) return [0, height / 2, width, height / 2];

  for (const cmd of commands) {
    const nums = cmd.match(/[\d.]+/g);
    if (nums && nums.length >= 2) {
      points.push(parseFloat(nums[0]), parseFloat(nums[1]) * (height / 80));
    }
  }
  return points;
}
