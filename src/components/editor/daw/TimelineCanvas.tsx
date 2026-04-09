import React, { useRef } from 'react';
import { Stage, Layer, Rect, Text, Group, Path, Line } from 'react-konva';
import { useSize } from '@/hooks/useSize';
import { TrackHeaderList } from './TrackHeaderList';

const RULER_HEIGHT = 40;
const TRACK_HEIGHT = 96;

export function TimelineCanvas() {
   const rulerContainerRef = useRef<HTMLDivElement>(null);
   const gridContainerRef = useRef<HTMLDivElement>(null);
   const { width: rulerWidth } = useSize(rulerContainerRef);
   const { width: gridWidth, height: gridHeight } = useSize(gridContainerRef);

   // ── Shared playhead position (will become interactive state later) ──
   const canvasWidth = rulerWidth || gridWidth;
   const playheadX = canvasWidth * 0.4;

   return (
      <>
         {/* ════════════════════════════════════════════════════════════
             Ruler Row  (Fixed at top, never scrolls vertically)
             ════════════════════════════════════════════════════════════ */}
         <div className="flex h-10 border-b border-[#22222a] bg-[#15151a] shrink-0 text-xs text-gray-500 font-mono select-none">
            {/* Header spacer – matches TrackHeaderList width */}
            <div className="w-[280px] bg-[#121215] border-r border-[#22222a] flex flex-col justify-center px-4 shrink-0 shadow-[2px_0_5px_rgba(0,0,0,0.5)] z-20" />

            {/* Ruler canvas */}
            <div className="flex-1 relative overflow-hidden bg-[#15151a]" ref={rulerContainerRef}>
               {rulerWidth > 0 && (
                  <Stage width={rulerWidth} height={RULER_HEIGHT} className="absolute inset-0">
                     {/* Ticks & time labels */}
                     <Layer>
                        {Array.from({ length: Math.ceil(rulerWidth / 100) + 1 }).map((_, i) => {
                           const x = i * 100 + 50;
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
                        <Line points={[0, 20, rulerWidth, 20]} stroke="#22222a" strokeWidth={1} />
                     </Layer>

                     {/* Playhead handle (triangle + line in ruler area) */}
                     <Layer>
                        <Group x={playheadX} y={0}>
                           <Path data="M-6,0 L6,0 L0,12 Z" fill="#ff0055" shadowColor="#ff0055" shadowBlur={10} />
                           <Line points={[0, 12, 0, RULER_HEIGHT]} stroke="#ff0055" strokeWidth={2} shadowColor="#ff0055" shadowBlur={8} />
                        </Group>
                     </Layer>
                  </Stage>
               )}
            </div>
         </div>

         {/* ════════════════════════════════════════════════════════════
             Track Area  (Scrollable vertically)
             ════════════════════════════════════════════════════════════ */}
         <div className="flex flex-1 overflow-y-auto relative overflow-x-hidden">
            <div className="flex w-full min-w-max h-fit min-h-full">
               <TrackHeaderList />

               {/* Grid canvas */}
               <div className="flex-1 bg-[#0a0a0c] overflow-hidden relative" ref={gridContainerRef}>
                  {gridWidth > 0 && gridHeight > 0 && (
                     <Stage width={gridWidth} height={gridHeight} className="absolute inset-0">
                        {/* Grid lines */}
                        <Layer>
                           {/* Vertical grid lines */}
                           {Array.from({ length: Math.ceil(gridWidth / 100) + 1 }).map((_, i) => (
                              <Line
                                 key={`v-${i}`}
                                 points={[i * 100, 0, i * 100, gridHeight]}
                                 stroke="#1a1a20"
                                 strokeWidth={1}
                              />
                           ))}

                           {/* Horizontal track separators */}
                           {Array.from({ length: Math.ceil(gridHeight / TRACK_HEIGHT) }).map((_, i) => (
                              <Line
                                 key={`h-${i}`}
                                 points={[0, (i + 1) * TRACK_HEIGHT, gridWidth, (i + 1) * TRACK_HEIGHT]}
                                 stroke="#22222a"
                                 strokeWidth={1}
                              />
                           ))}
                        </Layer>

                        {/* Track clips */}
                        <Layer>
                           {/* Track 0: Video Track (Placeholder) */}
                           <Group y={0} x={0}>
                              <Rect
                                 x={10} y={10} width={Math.max(1200, gridWidth - 20)} height={TRACK_HEIGHT - 20}
                                 fill="transparent"
                                 stroke="#3a3a45" strokeWidth={1} strokeDash={[5, 10]}
                                 cornerRadius={4}
                              />
                              <Text
                                 x={gridWidth / 2 - 100 > 0 ? gridWidth / 2 - 100 : 50}
                                 y={TRACK_HEIGHT / 2 - 5}
                                 text="영상을 분석하여 프레임이 추가될 예정입니다"
                                 fontSize={12} fontFamily="Arial" fill="#4a4a5a" fontStyle="italic"
                              />
                           </Group>

                           {/* Track 1: DLG */}
                           <Group y={TRACK_HEIGHT * 1} x={0}>
                              <Group x={150} y={8}>
                                 <Rect width={180} height={TRACK_HEIGHT - 16} fill="rgba(255,200,0,0.15)" stroke="#ffc800" strokeWidth={1} cornerRadius={2} />
                                 <Text x={4} y={4} text="dlg_scene1_take1.wav" fontSize={9} fontStyle="bold" fill="#ffc800" shadowColor="#ffc800" shadowBlur={2} />
                                 <Path data="M0,40 L20,30 L40,60 L60,20 L80,50 L120,40 L160,50 L180,40" stroke="#ffc800" strokeWidth={2} opacity={0.8} y={10} />
                              </Group>
                           </Group>

                           {/* Track 2: Music */}
                           <Group y={TRACK_HEIGHT * 2} x={0}>
                              <Group x={50} y={8}>
                                 <Rect
                                    width={800} height={TRACK_HEIGHT - 16}
                                    fill="rgba(0,240,255,0.1)"
                                    stroke="#00f0ff" strokeWidth={1}
                                    shadowColor="#00f0ff" shadowBlur={10} shadowOpacity={0.2}
                                    cornerRadius={2}
                                 />
                                 <Text x={8} y={12} text="bgm_cyber_city_loop" fontSize={10} fontFamily="Arial" fontStyle="bold" fill="#00f0ff" />
                                 <Line points={[50, TRACK_HEIGHT / 2 - 8, 750, TRACK_HEIGHT / 2 - 8]} stroke="rgba(0,240,255,0.5)" strokeWidth={1} />
                                 <Line points={[50, TRACK_HEIGHT / 2 + 8, 750, TRACK_HEIGHT / 2 + 8]} stroke="rgba(0,240,255,0.5)" strokeWidth={1} />
                              </Group>
                           </Group>

                           {/* Track 3: AMB */}
                           <Group y={TRACK_HEIGHT * 3} x={0}>
                              <Group x={350} y={8}>
                                 <Rect width={400} height={TRACK_HEIGHT - 16} fill="rgba(181,0,255,0.15)" stroke="#b500ff" strokeWidth={1} cornerRadius={2} shadowColor="#b500ff" shadowBlur={5} shadowOpacity={0.2} />
                                 <Text x={4} y={4} text="neon_rain_ambience" fontSize={9} fontStyle="bold" fill="#d455ff" shadowColor="#b500ff" shadowBlur={2} />
                                 <Path data="M0,40 Q100,50 200,30 T400,40" stroke="#d455ff" strokeWidth={1.5} opacity={0.6} y={10} />
                              </Group>
                           </Group>

                           {/* Track 4: Foley */}
                           <Group y={TRACK_HEIGHT * 4} x={0}>
                              <Group x={120} y={8}>
                                 <Rect width={60} height={TRACK_HEIGHT - 16} fill="rgba(181,0,255,0.2)" stroke="#b500ff" strokeWidth={1} cornerRadius={2} />
                                 <Text x={4} y={4} text="step_01" fontSize={9} fontStyle="bold" fill="#d455ff" />
                                 <Path data="M0,40 L16,24 L32,56 L40,32 L48,64 L60,40" stroke="#d455ff" strokeWidth={2} y={10} />
                              </Group>
                              <Group x={200} y={8}>
                                 <Rect width={60} height={TRACK_HEIGHT - 16} fill="rgba(181,0,255,0.2)" stroke="#b500ff" strokeWidth={1} cornerRadius={2} />
                                 <Text x={4} y={4} text="step_02" fontSize={9} fontStyle="bold" fill="#d455ff" />
                                 <Path data="M0,40 L8,48 L24,16 L40,64 L60,40" stroke="#d455ff" strokeWidth={2} y={10} />
                              </Group>
                           </Group>

                           {/* Track 5: SFX */}
                           <Group y={TRACK_HEIGHT * 5} x={0}>
                              <Group x={600} y={8}>
                                 <Rect width={250} height={TRACK_HEIGHT - 16} fill="rgba(57,255,20,0.15)" stroke="rgba(57,255,20,0.6)" strokeWidth={1} cornerRadius={2} shadowColor="#39ff14" shadowBlur={8} shadowOpacity={0.2} />
                                 <Text x={4} y={4} text="laser_shot.wav" fontSize={9} fontStyle="bold" fill="#39ff14" shadowColor="#39ff14" shadowBlur={2} />
                                 <Path data="M0,40 L30,40 L45,8 L60,72 L75,32 L90,48 L120,36 L180,44 L250,40 Z" fill="#39ff14" opacity={0.4} stroke="#39ff14" strokeWidth={1} y={10} />
                              </Group>
                           </Group>

                           {/* Track 6: Cinematic */}
                           <Group y={TRACK_HEIGHT * 6} x={0}>
                              <Group x={850} y={8}>
                                 <Rect width={400} height={TRACK_HEIGHT - 16}
                                    fillLinearGradientStartPoint={{ x: 0, y: 0 }}
                                    fillLinearGradientEndPoint={{ x: 400, y: TRACK_HEIGHT - 16 }}
                                    fillLinearGradientColorStops={[0, 'transparent', 0.5, 'rgba(0,240,255,0.3)', 1, 'rgba(0,240,255,0.6)']}
                                    stroke="#00f0ff" strokeWidth={0} cornerRadius={2}
                                 />
                                 <Line points={[0, TRACK_HEIGHT - 16, 400, TRACK_HEIGHT - 16]} stroke="#00f0ff" strokeWidth={1} />
                                 <Text x={4} y={4} text="synth_sweep_01.wav" fontSize={9} fontStyle="bold" fill="#00f0ff" shadowColor="#00f0ff" shadowBlur={3} />
                              </Group>
                           </Group>
                        </Layer>

                        {/* Playhead line (spans full grid height) */}
                        <Layer>
                           <Line
                              points={[playheadX, 0, playheadX, gridHeight]}
                              stroke="#ff0055"
                              strokeWidth={2}
                              shadowColor="#ff0055"
                              shadowBlur={8}
                           />
                        </Layer>
                     </Stage>
                  )}
               </div>
            </div>
         </div>
      </>
   );
}
