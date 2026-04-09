'use client';

import React from 'react';
import { Group, Rect, Text } from 'react-konva';

interface VideoFrameStripProps {
  width: number;       // 사용 가능한 전체 너비
  trackHeight: number;
}

const STRIP_PADDING = 10;

/**
 * 비디오 프레임 스트립 — 플레이스홀더
 * 
 * 향후 프레임 추출 파이프라인이 연결되면
 * 여기에 Konva Image 시퀀스로 대체됩니다.
 */
export function VideoFrameStrip({ width, trackHeight }: VideoFrameStripProps) {
  const innerWidth = Math.max(200, width - STRIP_PADDING * 2);
  const innerHeight = trackHeight - STRIP_PADDING * 2;

  return (
    <Group x={STRIP_PADDING} y={STRIP_PADDING}>
      {/* 점선 테두리 */}
      <Rect
        width={innerWidth}
        height={innerHeight}
        fill="transparent"
        stroke="#3a3a45"
        strokeWidth={1}
        dash={[5, 10]}
        cornerRadius={4}
      />

      {/* 안내 텍스트 */}
      <Text
        x={innerWidth / 2 - 100 > 0 ? innerWidth / 2 - 100 : 10}
        y={innerHeight / 2 - 5}
        text="영상을 분석하여 프레임이 추가될 예정입니다"
        fontSize={12}
        fontFamily="Arial"
        fill="#4a4a5a"
        fontStyle="italic"
      />
    </Group>
  );
}
