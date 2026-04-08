import React, { useRef } from 'react';
import { Stage, Layer, Rect, Text, Group, Path, Line } from 'react-konva';
import { useSize } from '@/hooks/useSize';

export function TrackGrid() {
   const containerRef = useRef<HTMLDivElement>(null);
   const { width, height } = useSize(containerRef);

   const trackHeight = 96; // h-24 = 6rem = 96px
   const tracksCount = 7;

   return (
      <div className="flex-1 bg-[#0a0a0c] overflow-hidden relative" ref={containerRef}>
         {width > 0 && height > 0 && (
            <Stage width={width} height={height} className="absolute inset-0">
               {/* Grid Layer */}
               <Layer>
                  {/* Draw Vertical Grid Lines */}
                  {Array.from({ length: Math.ceil(width / 100) + 1 }).map((_, i) => (
                     <Line
                        key={`v-${i}`}
                        points={[i * 100, 0, i * 100, height]}
                        stroke="#1a1a20"
                        strokeWidth={1}
                     />
                  ))}

                  {/* Draw Horizontal Track Separator Lines */}
                  {Array.from({ length: Math.ceil(height / trackHeight) }).map((_, i) => (
                     <Line
                        key={`h-${i}`}
                        points={[0, (i + 1) * trackHeight, width, (i + 1) * trackHeight]}
                        stroke="#22222a"
                        strokeWidth={1}
                     />
                  ))}
               </Layer>

               {/* Track Clips Layer */}
               <Layer>
                  {/* Track 0: Video Track (Placeholder) */}
                  <Group y={0} x={0}>
                     <Rect
                        x={10} y={10} width={Math.max(1200, width - 20)} height={trackHeight - 20}
                        fill="transparent"
                        stroke="#3a3a45" strokeWidth={1} strokeDash={[5, 10]}
                        cornerRadius={4}
                     />
                     <Text
                        x={width / 2 - 100 > 0 ? width / 2 - 100 : 50}
                        y={trackHeight / 2 - 5}
                        text="영상을 분석하여 프레임이 추가될 예정입니다"
                        fontSize={12} fontFamily="Arial" fill="#4a4a5a" fontStyle="italic"
                     />
                  </Group>

                  {/* Track 1: DLG */}
                  <Group y={trackHeight * 1} x={0}>
                     {/* Audio block (Dialogue) */}
                     <Group x={150} y={8}>
                        <Rect width={180} height={trackHeight - 16} fill="rgba(255,200,0,0.15)" stroke="#ffc800" strokeWidth={1} cornerRadius={2} />
                        <Text x={4} y={4} text="dlg_scene1_take1.wav" fontSize={9} fontStyle="bold" fill="#ffc800" shadowColor="#ffc800" shadowBlur={2} />
                        <Path data="M0,40 L20,30 L40,60 L60,20 L80,50 L120,40 L160,50 L180,40" stroke="#ffc800" strokeWidth={2} opacity={0.8} y={10} />
                     </Group>
                  </Group>

                  {/* Track 2: Music */}
                  <Group y={trackHeight * 2} x={0}>
                     <Group x={50} y={8}>
                        <Rect
                           width={800} height={trackHeight - 16}
                           fill="rgba(0,240,255,0.1)"
                           stroke="#00f0ff" strokeWidth={1}
                           shadowColor="#00f0ff" shadowBlur={10} shadowOpacity={0.2}
                           cornerRadius={2}
                        />
                        <Text x={8} y={12} text="bgm_cyber_city_loop" fontSize={10} fontFamily="Arial" fontStyle="bold" fill="#00f0ff" />
                        <Line points={[50, trackHeight / 2 - 8, 750, trackHeight / 2 - 8]} stroke="rgba(0,240,255,0.5)" strokeWidth={1} />
                        <Line points={[50, trackHeight / 2 + 8, 750, trackHeight / 2 + 8]} stroke="rgba(0,240,255,0.5)" strokeWidth={1} />
                     </Group>
                  </Group>

                  {/* Track 3: AMB */}
                  <Group y={trackHeight * 3} x={0}>
                     <Group x={350} y={8}>
                        <Rect width={400} height={trackHeight - 16} fill="rgba(181,0,255,0.15)" stroke="#b500ff" strokeWidth={1} cornerRadius={2} shadowColor="#b500ff" shadowBlur={5} shadowOpacity={0.2} />
                        <Text x={4} y={4} text="neon_rain_ambience" fontSize={9} fontStyle="bold" fill="#d455ff" shadowColor="#b500ff" shadowBlur={2} />
                        <Path data="M0,40 Q100,50 200,30 T400,40" stroke="#d455ff" strokeWidth={1.5} opacity={0.6} y={10} />
                     </Group>
                  </Group>

                  {/* Track 4: Foley */}
                  <Group y={trackHeight * 4} x={0}>
                     <Group x={120} y={8}>
                        <Rect width={60} height={trackHeight - 16} fill="rgba(181,0,255,0.2)" stroke="#b500ff" strokeWidth={1} cornerRadius={2} />
                        <Text x={4} y={4} text="step_01" fontSize={9} fontStyle="bold" fill="#d455ff" />
                        <Path data="M0,40 L16,24 L32,56 L40,32 L48,64 L60,40" stroke="#d455ff" strokeWidth={2} y={10} />
                     </Group>
                     <Group x={200} y={8}>
                        <Rect width={60} height={trackHeight - 16} fill="rgba(181,0,255,0.2)" stroke="#b500ff" strokeWidth={1} cornerRadius={2} />
                        <Text x={4} y={4} text="step_02" fontSize={9} fontStyle="bold" fill="#d455ff" />
                        <Path data="M0,40 L8,48 L24,16 L40,64 L60,40" stroke="#d455ff" strokeWidth={2} y={10} />
                     </Group>
                  </Group>

                  {/* Track 5: SFX */}
                  <Group y={trackHeight * 5} x={0}>
                     {/* Hard SFX block */}
                     <Group x={600} y={8}>
                        <Rect width={250} height={trackHeight - 16} fill="rgba(57,255,20,0.15)" stroke="rgba(57,255,20,0.6)" strokeWidth={1} cornerRadius={2} shadowColor="#39ff14" shadowBlur={8} shadowOpacity={0.2} />
                        <Text x={4} y={4} text="laser_shot.wav" fontSize={9} fontStyle="bold" fill="#39ff14" shadowColor="#39ff14" shadowBlur={2} />
                        <Path data="M0,40 L30,40 L45,8 L60,72 L75,32 L90,48 L120,36 L180,44 L250,40 Z" fill="#39ff14" opacity={0.4} stroke="#39ff14" strokeWidth={1} y={10} />
                     </Group>
                  </Group>

                  {/* Track 6: Cinematic */}
                  <Group y={trackHeight * 6} x={0}>
                     {/* Cinematic block */}
                     <Group x={850} y={8}>
                        <Rect width={400} height={trackHeight - 16}
                           fillLinearGradientStartPoint={{ x: 0, y: 0 }}
                           fillLinearGradientEndPoint={{ x: 400, y: trackHeight - 16 }}
                           fillLinearGradientColorStops={[0, 'transparent', 0.5, 'rgba(0,240,255,0.3)', 1, 'rgba(0,240,255,0.6)']}
                           stroke="#00f0ff" strokeWidth={0} cornerRadius={2}
                        />
                        <Line points={[0, trackHeight - 16, 400, trackHeight - 16]} stroke="#00f0ff" strokeWidth={1} />
                        <Text x={4} y={4} text="synth_sweep_01.wav" fontSize={9} fontStyle="bold" fill="#00f0ff" shadowColor="#00f0ff" shadowBlur={3} />
                     </Group>
                  </Group>
               </Layer>
            </Stage>
         )}
      </div>
   );
}
