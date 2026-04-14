import React from 'react';
import { Group, Rect } from 'react-konva';
import { Track } from '../types';

interface TrackOverviewProps {
  track: Track;
  trackHeight: number;
  pixelsPerSecond: number;
  scrollX: number;
  canvasWidth: number;
}

export function TrackOverview({ track, trackHeight, pixelsPerSecond, scrollX, canvasWidth }: TrackOverviewProps) {
  // 메인 트랙의 모든 서브트랙에서 클립 수집
  const overviewClips = track.subTracks?.flatMap(subTrack => subTrack.clips) || [];

  return (
    <Group>
      {/* 백그라운드를 원하면 빈 Rect를 둘 수도 있으나, 이미 GridLayer에서 처리됨 */}
      
      {overviewClips.map((clip) => {
        const x = clip.startTime * pixelsPerSecond - scrollX;
        const width = clip.duration * pixelsPerSecond;
        
        // 화면 밖에 있는 건 렌더링 무시
        if (x + width < 0 || x > canvasWidth) return null;

        // 트랙 중앙에 얇게 배치 (예: 높이의 1/3)
        const overviewHeight = trackHeight * 0.3;
        const y = (trackHeight - overviewHeight) / 2;

        return (
          <Rect
            key={clip.id}
            x={x}
            y={y}
            width={width}
            height={overviewHeight}
            fill={clip.color || track.color || '#555'}
            opacity={0.6}
            cornerRadius={4}
          />
        );
      })}
    </Group>
  );
}
