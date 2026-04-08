import React, { useRef } from 'react';
import { Stage, Layer, Text, Group, Path, Line } from 'react-konva';
import { useSize } from '@/hooks/useSize';

export function TimelineRuler() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { width, height } = useSize(containerRef);

  return (
    <div className="flex h-10 border-b border-[#22222a] bg-[#15151a] shrink-0 text-xs text-gray-500 font-mono select-none">
      <div className="w-[280px] bg-[#121215] border-r border-[#22222a] flex flex-col justify-center px-4 shrink-0 shadow-[2px_0_5px_rgba(0,0,0,0.5)] z-20">
      </div>

      <div className="flex-1 relative overflow-hidden bg-[#15151a]" ref={containerRef}>
        {width > 0 && height > 0 && (
          <Stage width={width} height={height} className="absolute inset-0">
            <Layer>
              {/* Ruler ticks and text */}
              {Array.from({ length: Math.ceil(width / 100) + 1 }).map((_, i) => {
                const x = i * 100 + 50; // offset slightly like original left-[5%]
                const minutes = Math.floor((i * 15) / 60);
                const seconds = (i * 15) % 60;
                const timeString = `${minutes}:${seconds.toString().padStart(2, '0')}`;

                return (
                  <Group key={i} x={x} y={15}>
                    <Line points={[0, 0, 0, 5]} stroke="#b500ff" strokeWidth={1} opacity={0.8} />
                    <Text x={4} y={-2} text={timeString} fontSize={10} fill="#b500ff" opacity={0.8} />
                  </Group>
                );
              })}

              {/* Bottom border of the ruler track area */}
              <Line points={[0, 20, width, 20]} stroke="#22222a" strokeWidth={1} />
            </Layer>

            {/* Playhead Layer */}
            <Layer>
              <Group x={width * 0.4} y={0}>
                {/* Downward triangle handle */}
                <Path data="M-6,0 L6,0 L0,12 Z" fill="#ff0055" shadowColor="#ff0055" shadowBlur={10} />
                {/* Playhead vertical line within ruler */}
                <Line points={[0, 12, 0, height]} stroke="#ff0055" strokeWidth={2} shadowColor="#ff0055" shadowBlur={8} />
              </Group>
            </Layer>
          </Stage>
        )}
      </div>
    </div>
  );
}
