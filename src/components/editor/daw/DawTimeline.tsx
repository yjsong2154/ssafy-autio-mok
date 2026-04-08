import React from 'react';
import { TimelineRuler } from './TimelineRuler';
import { TrackHeaderList } from './TrackHeaderList';
import { TrackGrid } from './TrackGrid';

export function DawTimeline() {
  return (
    <div className="flex flex-col flex-1 bg-[#0a0a0c] overflow-hidden min-h-[300px]">
      <TimelineRuler />
      <div className="flex flex-1 overflow-y-auto relative overflow-x-hidden">
        <div className="flex w-full min-w-max h-fit min-h-full">
          <TrackHeaderList />
          <TrackGrid />
        </div>
      </div>
    </div>
  );
}
