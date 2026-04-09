'use client';

import React from 'react';
import { Group, Rect, Text, Path } from 'react-konva';
import { Clip } from '../types';

interface AudioClipProps {
  clip: Clip;
  trackHeight: number;
  pixelsPerSecond: number;
}

const CLIP_PADDING = 8;

/**
 * 개별 오디오 클립 — 배경 + 이름 + 웨이브폼
 * 
 * Track 위에 배치되는 단위 요소.
 * clip.startTime × pixelsPerSecond로 x 위치가 결정됩니다.
 */
export function AudioClip({ clip, trackHeight, pixelsPerSecond }: AudioClipProps) {
  const clipWidth = clip.duration * pixelsPerSecond;
  const clipX = clip.startTime * pixelsPerSecond;
  const innerHeight = trackHeight - CLIP_PADDING * 2;

  // 색상에서 rgba 배경 생성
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

      {/* 웨이브폼 (있으면 표시) */}
      {clip.waveformPath && (
        <Path
          data={clip.waveformPath}
          stroke={clip.color}
          strokeWidth={2}
          opacity={0.7}
          y={10}
        />
      )}
    </Group>
  );
}

/** hex 색상을 rgba로 변환 */
function hexToRgba(hex: string, alpha: number): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return `rgba(180,180,180,${alpha})`;
  const r = parseInt(result[1], 16);
  const g = parseInt(result[2], 16);
  const b = parseInt(result[3], 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
