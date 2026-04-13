'use client';

import React, { useState, useCallback, useRef } from 'react';
import { Group, Rect, Text, Line } from 'react-konva';
import { KonvaEventObject } from 'konva/lib/Node';
import { Clip } from '../types';
import { useAudioWaveform } from '@/hooks/useAudioWaveform';
import { useTimelineStore } from '@/stores/useTimelineStore';

interface AudioClipProps {
  clip: Clip;
  trackId: string;
  trackHeight: number;
  pixelsPerSecond: number;
  scrollX: number;
}

const CLIP_PADDING = 8;
const LABEL_HEIGHT = 16;
const HANDLE_WIDTH = 6;        // 리사이즈 핸들 너비
const HANDLE_HIT_WIDTH = 12;   // 핸들 히트 영역 (잡기 쉽게)

/**
 * 개별 오디오 클립 — 드래그 이동 + 리사이즈 핸들 + 웨이브폼
 *
 * - 클립 본체를 드래그하면 좌우 이동 (startTime 변경)
 * - 호버 시 양쪽 끝에 리사이즈 핸들 표시
 * - 핸들 드래그 시 트림 (잘라내기, 속도 변경 아님)
 */
export function AudioClip({ clip, trackId, trackHeight, pixelsPerSecond, scrollX }: AudioClipProps) {
  const clipWidth = clip.duration * pixelsPerSecond;
  const clipX = clip.startTime * pixelsPerSecond - scrollX;
  const innerHeight = trackHeight - CLIP_PADDING * 2;

  const [isHovered, setIsHovered] = useState(false);

  // Store 액션
  const moveClip = useTimelineStore((s) => s.moveClip);
  const trimClipLeft = useTimelineStore((s) => s.trimClipLeft);
  const trimClipRight = useTimelineStore((s) => s.trimClipRight);

  // 드래그 시작 시점의 값을 기억
  const dragStartRef = useRef({ startTime: 0, x: 0 });
  const trimStartRef = useRef({ sourceOffset: 0, duration: 0, startTime: 0, x: 0 });

  // 웨이브폼 추출
  const { waveform } = useAudioWaveform({
    src: clip.audioSrc || '',
    samplesCount: Math.max(50, Math.round(clipWidth / 2)),
  });

  const bgFill = hexToRgba(clip.color, 0.15);

  // ═══════════════════════════════════════════════
  //  클립 본체 드래그 (좌우 이동)
  // ═══════════════════════════════════════════════

  const handleDragStart = useCallback((e: KonvaEventObject<DragEvent>) => {
    dragStartRef.current = {
      startTime: clip.startTime,
      x: e.target.x(),
    };
  }, [clip.startTime]);

  const handleDragMove = useCallback((e: KonvaEventObject<DragEvent>) => {
    // y축 고정
    e.target.y(CLIP_PADDING);

    const dx = e.target.x() - dragStartRef.current.x;
    const deltaSec = dx / pixelsPerSecond;
    const newStartTime = Math.max(0, dragStartRef.current.startTime + deltaSec);
    moveClip(trackId, clip.id, newStartTime);
  }, [pixelsPerSecond, trackId, clip.id, moveClip]);

  const handleDragEnd = useCallback((e: KonvaEventObject<DragEvent>) => {
    // 최종 위치를 반영한 후 Konva 노드 위치를 리셋 (React state가 관리)
    const dx = e.target.x() - dragStartRef.current.x;
    const deltaSec = dx / pixelsPerSecond;
    const newStartTime = Math.max(0, dragStartRef.current.startTime + deltaSec);
    moveClip(trackId, clip.id, newStartTime);
  }, [pixelsPerSecond, trackId, clip.id, moveClip]);

  // ═══════════════════════════════════════════════
  //  왼쪽 핸들 드래그 (트림 시작)
  // ═══════════════════════════════════════════════

  const handleLeftTrimStart = useCallback((e: KonvaEventObject<DragEvent>) => {
    e.cancelBubble = true; // 부모 그룹 드래그 방지
    trimStartRef.current = {
      sourceOffset: clip.sourceOffset,
      duration: clip.duration,
      startTime: clip.startTime,
      x: e.target.x(),
    };
  }, [clip.sourceOffset, clip.duration, clip.startTime]);

  const handleLeftTrimMove = useCallback((e: KonvaEventObject<DragEvent>) => {
    e.cancelBubble = true;
    e.target.y(0); // y축 고정

    const dx = e.target.x() - trimStartRef.current.x;
    const deltaSec = dx / pixelsPerSecond;
    trimClipLeft(trackId, clip.id, deltaSec);
  }, [pixelsPerSecond, trackId, clip.id, trimClipLeft]);

  const handleLeftTrimEnd = useCallback((e: KonvaEventObject<DragEvent>) => {
    e.cancelBubble = true;
    // 핸들 위치 리셋 (React가 새 clipX로 다시 그림)
    e.target.x(0);
  }, []);

  // ═══════════════════════════════════════════════
  //  오른쪽 핸들 드래그 (트림 끝)
  // ═══════════════════════════════════════════════

  const handleRightTrimStart = useCallback((e: KonvaEventObject<DragEvent>) => {
    e.cancelBubble = true;
    trimStartRef.current = {
      sourceOffset: clip.sourceOffset,
      duration: clip.duration,
      startTime: clip.startTime,
      x: e.target.x(),
    };
  }, [clip.sourceOffset, clip.duration, clip.startTime]);

  const handleRightTrimMove = useCallback((e: KonvaEventObject<DragEvent>) => {
    e.cancelBubble = true;
    e.target.y(0);

    const dx = e.target.x() - trimStartRef.current.x;
    const deltaSec = dx / pixelsPerSecond;
    const newDuration = trimStartRef.current.duration + deltaSec;
    trimClipRight(trackId, clip.id, newDuration);
  }, [pixelsPerSecond, trackId, clip.id, trimClipRight]);

  const handleRightTrimEnd = useCallback((e: KonvaEventObject<DragEvent>) => {
    e.cancelBubble = true;
    // 핸들 위치 리셋
    e.target.x(clipWidth - HANDLE_WIDTH);
  }, [clipWidth]);

  // ═══════════════════════════════════════════════
  //  커서 스타일 관리
  // ═══════════════════════════════════════════════

  const setCursor = useCallback((cursor: string) => {
    const stage = document.querySelector('canvas');
    if (stage) stage.style.cursor = cursor;
  }, []);

  return (
    <Group
      x={clipX}
      y={CLIP_PADDING}
      draggable
      onDragStart={handleDragStart}
      onDragMove={handleDragMove}
      onDragEnd={handleDragEnd}
      onMouseEnter={() => { setIsHovered(true); setCursor('grab'); }}
      onMouseLeave={() => { setIsHovered(false); setCursor('default'); }}
    >
      {/* 클립 배경 */}
      <Rect
        name="clipBody"
        width={clipWidth}
        height={innerHeight}
        fill={bgFill}
        stroke={isHovered ? lightenColor(clip.color, 0.3) : clip.color}
        strokeWidth={isHovered ? 1.5 : 1}
        cornerRadius={2}
        shadowColor={clip.color}
        shadowBlur={isHovered ? 8 : 5}
        shadowOpacity={isHovered ? 0.4 : 0.2}
      />

      {/* 클립 이름 */}
      <Text
        x={HANDLE_WIDTH + 2}
        y={4}
        text={clip.name}
        fontSize={9}
        fontStyle="bold"
        fill={clip.color}
        shadowColor={clip.color}
        shadowBlur={2}
        listening={false}
      />

      {/* 웨이브폼 렌더링 */}
      {waveform ? (
        <WaveformDisplay
          peaks={waveform.peaks}
          width={clipWidth}
          height={innerHeight - LABEL_HEIGHT}
          offsetY={LABEL_HEIGHT}
          color={clip.color}
          sourceOffset={clip.sourceOffset}
          sourceDuration={clip.sourceDuration}
          clipDuration={clip.duration}
        />
      ) : null}

      {/* ═══════════════════════════════════════
          리사이즈 핸들 (호버 시 표시)
          ═══════════════════════════════════════ */}
      {isHovered && (
        <>
          {/* 왼쪽 핸들 */}
          <Group
            x={0}
            y={0}
            draggable
            dragBoundFunc={(pos) => ({ x: pos.x, y: pos.y })}
            onDragStart={handleLeftTrimStart}
            onDragMove={handleLeftTrimMove}
            onDragEnd={handleLeftTrimEnd}
            onMouseEnter={() => setCursor('col-resize')}
            onMouseLeave={() => setCursor('grab')}
          >
            {/* 히트 영역 (투명, 넓게) */}
            <Rect
              x={-HANDLE_HIT_WIDTH / 2 + HANDLE_WIDTH / 2}
              width={HANDLE_HIT_WIDTH}
              height={innerHeight}
              fill="transparent"
            />
            {/* 시각적 핸들 */}
            <Rect
              width={HANDLE_WIDTH}
              height={innerHeight}
              fill={clip.color}
              opacity={0.6}
              cornerRadius={[2, 0, 0, 2]}
            />
            {/* 핸들 그립 라인 */}
            <Line
              points={[HANDLE_WIDTH / 2, innerHeight * 0.3, HANDLE_WIDTH / 2, innerHeight * 0.7]}
              stroke="white"
              strokeWidth={1}
              opacity={0.8}
            />
          </Group>

          {/* 오른쪽 핸들 */}
          <Group
            x={clipWidth - HANDLE_WIDTH}
            y={0}
            draggable
            dragBoundFunc={(pos) => ({ x: pos.x, y: pos.y })}
            onDragStart={handleRightTrimStart}
            onDragMove={handleRightTrimMove}
            onDragEnd={handleRightTrimEnd}
            onMouseEnter={() => setCursor('col-resize')}
            onMouseLeave={() => setCursor('grab')}
          >
            {/* 히트 영역 */}
            <Rect
              x={-HANDLE_HIT_WIDTH / 2 + HANDLE_WIDTH / 2}
              width={HANDLE_HIT_WIDTH}
              height={innerHeight}
              fill="transparent"
            />
            {/* 시각적 핸들 */}
            <Rect
              width={HANDLE_WIDTH}
              height={innerHeight}
              fill={clip.color}
              opacity={0.6}
              cornerRadius={[0, 2, 2, 0]}
            />
            {/* 핸들 그립 라인 */}
            <Line
              points={[HANDLE_WIDTH / 2, innerHeight * 0.3, HANDLE_WIDTH / 2, innerHeight * 0.7]}
              stroke="white"
              strokeWidth={1}
              opacity={0.8}
            />
          </Group>
        </>
      )}
    </Group>
  );
}

// ═══════════════════════════════════════════════════════════
//  웨이브폼 디스플레이 (트림 구간만 표시)
// ═══════════════════════════════════════════════════════════

interface WaveformDisplayProps {
  peaks: number[];
  width: number;
  height: number;
  offsetY: number;
  color: string;
  sourceOffset: number;
  sourceDuration: number;
  clipDuration: number;
}

function WaveformDisplay({
  peaks, width, height, offsetY, color,
  sourceOffset, sourceDuration, clipDuration,
}: WaveformDisplayProps) {
  if (peaks.length === 0 || sourceDuration <= 0) return null;

  // 전체 웨이브폼 중 트림된 구간만 추출
  const startRatio = sourceOffset / sourceDuration;
  const endRatio = (sourceOffset + clipDuration) / sourceDuration;
  const startIdx = Math.floor(startRatio * peaks.length);
  const endIdx = Math.ceil(endRatio * peaks.length);
  const visiblePeaks = peaks.slice(startIdx, endIdx);

  if (visiblePeaks.length === 0) return null;

  const centerY = height / 2;
  const maxAmp = (height / 2) * 0.9;

  const fillPoints: number[] = [];
  const stepWidth = width / visiblePeaks.length;

  // 위쪽 (좌→우)
  for (let i = 0; i < visiblePeaks.length; i++) {
    fillPoints.push(i * stepWidth, centerY - visiblePeaks[i] * maxAmp);
  }
  // 아래쪽 (우→좌, 거울)
  for (let i = visiblePeaks.length - 1; i >= 0; i--) {
    fillPoints.push(i * stepWidth, centerY + visiblePeaks[i] * maxAmp);
  }

  return (
    <Group y={offsetY} listening={false}>
      <Line
        points={fillPoints}
        fill={hexToRgba(color, 0.3)}
        stroke={color}
        strokeWidth={0.5}
        opacity={0.8}
        closed={true}
      />
      <Line
        points={[0, centerY, width, centerY]}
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

function lightenColor(hex: string, amount: number): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return hex;
  const r = Math.min(255, parseInt(result[1], 16) + Math.round(255 * amount));
  const g = Math.min(255, parseInt(result[2], 16) + Math.round(255 * amount));
  const b = Math.min(255, parseInt(result[3], 16) + Math.round(255 * amount));
  return `rgb(${r},${g},${b})`;
}
