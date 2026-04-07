import React from 'react';

export function TrackHeaderList() {
  const tracks = [
    { id: 1, name: 'Ambience', io: 'Stereo Mix' },
    { id: 2, name: 'Foley', io: 'Input 1-2' },
    { id: 3, name: 'Hard SFX', io: 'Aux 5-6' },
    { id: 4, name: 'Cinematic', io: '' },
  ];

  return (
    <div className="w-[280px] bg-[#121215] border-r border-[#22222a] flex flex-col shrink-0 z-10 shadow-[2px_0_10px_rgba(0,0,0,0.6)]">
      {tracks.map((track) => (
        <div key={track.id} className="h-24 border-b border-[#22222a] p-2 flex flex-col justify-between hover:bg-[#1a1a20] transition-colors">
          <div className="flex justify-between items-center">
            <span className="font-bold text-sm text-gray-200">{track.name}</span>
            <div className="flex gap-1">
              <button className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold bg-[#1a1a20] border border-[#2a2a35] text-gray-400 hover:text-[#00f0ff] hover:border-[#00f0ff] transition-all">S</button>
              <button className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold bg-[#1a1a20] border border-[#2a2a35] text-gray-400 hover:text-[#ff0055] hover:border-[#ff0055] transition-all">M</button>
              {track.id === 2 ? (
                <button className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold bg-[#ff0055]/20 text-[#ff0055] border border-[#ff0055] shadow-[0_0_8px_rgba(255,0,85,0.6)]">R</button>
              ) : (
                <button className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold bg-[#1a1a20] border border-[#2a2a35] text-[#ff0055]/50 hover:bg-[#ff0055]/20 hover:border-[#ff0055] hover:text-[#ff0055] transition-all">R</button>
              )}
            </div>
          </div>
          
          <div className="flex flex-col gap-1.5 mt-auto">
            <div className="flex items-center gap-2">
              <span className="text-[9px] uppercase font-bold text-gray-600 tracking-wide w-4">PAN</span>
              <div className="flex-1 h-3 bg-[#0a0a0c] border border-[#2a2a35] rounded-full relative flex items-center px-1">
                <div className="w-2.5 h-2.5 bg-[#00f0ff] rounded-full absolute left-1/2 -ml-1.5 shadow-[0_0_5px_#00f0ff]"></div>
              </div>
              {/* Level meters */}
              <div className="w-4 h-6 flex gap-0.5 self-end ml-1">
                 <div className="flex-1 bg-gradient-to-t from-[#00f0ff] via-[#b500ff] to-[#ff0055] rounded-sm opacity-90 shadow-[0_0_3px_#ff0055]"></div>
                 <div className="flex-1 bg-gradient-to-t from-[#00f0ff] via-[#b500ff] to-[#ff0055] rounded-sm opacity-90 shadow-[0_0_3px_#ff0055]"></div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-[9px] uppercase font-bold text-gray-600 tracking-wide w-4">I/O</span>
              <span className="text-xs font-semibold text-[#00f0ff] mix-blend-screen">{track.io}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
