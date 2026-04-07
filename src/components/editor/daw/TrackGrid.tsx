import React from 'react';

export function TrackGrid() {
  return (
    <div className="flex-1 bg-[#0a0a0c] overflow-auto relative">
      {/* Grid Lines */}
      <div className="absolute inset-0 z-0 pointer-events-none" 
           style={{ backgroundSize: '100px 100%', backgroundImage: 'linear-gradient(to right, #1a1a20 1px, transparent 1px)' }}>
      </div>

      {/* Track 1: Ambience */}
      <div className="h-24 border-b border-[#22222a] relative group z-10 w-[150%] hover:bg-white/[0.02]">
        <div className="absolute top-2 bottom-2 left-[5%] w-[800px] bg-[#00f0ff]/10 border border-[#00f0ff] rounded-sm shadow-[0_0_10px_rgba(0,240,255,0.2)] overflow-hidden">
          <div className="px-2 py-1 flex justify-between items-center text-[10px] font-bold text-[#00f0ff]">
            <span>neon_city_ambience.wav</span>
            <span>0 dB</span>
          </div>
          {/* waveform representation */}
          <div className="absolute inset-x-0 bottom-0 top-6 flex items-center px-2 opacity-60">
             <div className="w-full h-1/2 border-t border-b border-[#00f0ff]/50"></div>
          </div>
        </div>
      </div>

      {/* Track 2: Foley */}
      <div className="h-24 border-b border-[#22222a] relative z-10 w-[150%] hover:bg-white/[0.02]">
         {/* Audio block 1 */}
         <div className="absolute top-2 bottom-2 left-[20%] w-[80px] bg-[#b500ff]/20 border border-[#b500ff] rounded-sm flex flex-col pt-1 group hover:border-[#d455ff] hover:shadow-[0_0_8px_rgba(181,0,255,0.6)] transition-all">
            <span className="text-[9px] font-bold text-[#d455ff] px-1 drop-shadow-[0_0_2px_#b500ff]">cyber_step_01</span>
            <div className="flex-1 flex items-center opacity-80">
               <svg preserveAspectRatio="none" viewBox="0 0 100 100" className="w-full h-full stroke-[#d455ff]" strokeWidth="2" fill="none"><path d="M0,50 L20,30 L40,70 L50,40 L60,80 L80,20 L100,50" /></svg>
            </div>
         </div>
         {/* Audio block 2 */}
         <div className="absolute top-2 bottom-2 left-[32%] w-[80px] bg-[#b500ff]/20 border border-[#b500ff] rounded-sm flex flex-col pt-1 group hover:border-[#d455ff] hover:shadow-[0_0_8px_rgba(181,0,255,0.6)] transition-all">
            <span className="text-[9px] font-bold text-[#d455ff] px-1 drop-shadow-[0_0_2px_#b500ff]">cyber_step_02</span>
             <div className="flex-1 flex items-center opacity-80">
               <svg preserveAspectRatio="none" viewBox="0 0 100 100" className="w-full h-full stroke-[#d455ff]" strokeWidth="2" fill="none"><path d="M0,50 L10,60 L30,20 L50,80 L70,30 L90,60 L100,50" /></svg>
            </div>
         </div>
         {/* Audio block 3 (Selected/Recording) */}
         <div className="absolute top-[6px] bottom-[6px] left-[44%] w-[80px] bg-[#ff0055]/20 border-2 border-[#ff0055] rounded-sm shadow-[0_0_15px_rgba(255,0,85,0.5)] flex flex-col z-20">
            <div className="bg-[#ff0055] text-white text-[9px] font-black px-1 py-0.5 tracking-wider shadow-[0_0_5px_#ff0055]">REC_03</div>
             <div className="flex-1 flex items-center opacity-100">
               <svg preserveAspectRatio="none" viewBox="0 0 100 100" className="w-full h-full stroke-[#ff0055] drop-shadow-[0_0_3px_#ff0055]" strokeWidth="3" fill="none"><path d="M0,50 L25,10 L40,70 L70,20 L100,50" /></svg>
            </div>
         </div>
      </div>

      {/* Track 3: Hard SFX */}
      <div className="h-24 border-b border-[#22222a] relative z-10 w-[150%] hover:bg-white/[0.02]">
         <div className="absolute top-2 bottom-2 left-[80%] w-[300px] bg-[#39ff14]/15 border border-[#39ff14]/60 rounded-sm flex flex-col pt-1 shadow-[0_0_8px_rgba(57,255,20,0.2)]">
            <span className="text-[9px] font-bold text-[#39ff14] px-1 drop-shadow-[0_0_2px_#39ff14]">laser_shot.wav</span>
            <div className="flex-1 flex items-center opacity-80 overflow-hidden">
               <svg preserveAspectRatio="none" viewBox="0 0 100 100" className="w-full h-full stroke-[#39ff14] fill-[#39ff14] fill-opacity-40" strokeWidth="1">
                 <path d="M0,50 L10,50 L15,10 L20,90 L25,40 L30,60 L40,45 L60,55 L100,50 Z" />
               </svg>
            </div>
         </div>
      </div>

      {/* Track 4: Cinematic */}
      <div className="h-24 border-b border-[#22222a] relative z-10 w-[150%] hover:bg-white/[0.02]">
         <div className="absolute top-2 bottom-2 left-[58%] w-[600px] bg-gradient-to-r from-transparent to-[#00f0ff]/20 border border-transparent border-b-[#00f0ff] rounded-sm flex flex-col pt-1">
            <span className="text-[9px] font-bold text-[#00f0ff] px-1 drop-shadow-[0_0_3px_#00f0ff]">synth_sweep_01.wav</span>
            <div className="absolute bottom-0 right-0 left-0 h-full opacity-50 flex items-end">
               <div className="w-full h-full bg-gradient-to-tr from-transparent via-[#00f0ff]/30 to-[#00f0ff]/60"></div>
            </div>
         </div>
      </div>
      
    </div>
  );
}
