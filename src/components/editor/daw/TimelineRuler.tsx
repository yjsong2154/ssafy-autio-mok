import React from 'react';

export function TimelineRuler() {
  return (
    <div className="flex h-10 border-b border-[#22222a] bg-[#15151a] shrink-0 text-xs text-gray-500 font-mono select-none">
      <div className="w-[280px] bg-[#121215] border-r border-[#22222a] flex flex-col justify-center px-4 shrink-0 shadow-[2px_0_5px_rgba(0,0,0,0.5)] z-20">
        <div className="flex justify-between w-24">
          <span className="text-[9px] uppercase font-bold tracking-wider text-[#b500ff]">MIN : SECS</span>
        </div>
        <div className="flex justify-between w-24 mt-0.5">
          <span className="text-[9px] uppercase font-bold tracking-wider text-[#00f0ff]">BARS | BEATS</span>
        </div>
      </div>
      
      <div className="flex-1 relative overflow-hidden bg-[#15151a]">
        {/* Playhead handle */}
        <div className="absolute left-[40%] top-0 w-3 h-3 bg-[#ff0055] cursor-pointer shadow-[0_0_10px_#ff0055]" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}></div>
        <div className="absolute left-[40%] top-3 bottom-0 w-[2px] bg-[#ff0055] z-30 shadow-[0_0_8px_#ff0055]"></div>
        
        {/* Min : Secs track */}
        <div className="h-5 flex items-center border-b border-[#22222a] px-2 opacity-80 text-[#b500ff]">
          <div className="absolute left-[5%]">0:00</div>
          <div className="absolute left-[20%]">0:15</div>
          <div className="absolute left-[35%]">0:30</div>
          <div className="absolute left-[50%] flex items-center"><div className="w-1 h-3 bg-[#ff0055] mr-1"></div>0:45</div>
          <div className="absolute left-[65%]">1:00</div>
          <div className="absolute left-[80%]">1:15</div>
        </div>
        {/* Bars | Beats track */}
        <div className="h-5 flex items-center px-2 pt-0.5 font-semibold text-[10px] text-gray-500">
           <div className="absolute left-[5%] text-gray-600">1 | 1 | 000</div>
           <div className="absolute left-[28%] text-[#00f0ff]">9 | 1 | 000</div>
           <div className="absolute left-[52%] text-gray-600">17 | 1 | 000</div>
           <div className="absolute left-[75%] px-1 bg-[#00f0ff]/20 text-[#00f0ff] rounded border border-[#00f0ff]/50">25 | 1 | 000</div>
        </div>
      </div>
    </div>
  );
}
