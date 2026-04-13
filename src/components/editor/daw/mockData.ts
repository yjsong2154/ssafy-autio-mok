import { Track } from './types';

// ── Mock 트랙/클립 데이터 ──
// 기존 TimelineCanvas에 하드코딩되어 있던 더미를 구조화한 것

export const MOCK_TRACKS: Track[] = [
  {
    id: 'video',
    name: 'Video',
    type: 'video',
    color: '#3a3a45',
    io: 'samplevideo.mp4',
    videoSrc: '/sample/samplevideo.mp4',
    clips: [],
    subTracks: [],
  },
  {
    id: 'dlg',
    name: 'DLG',
    type: 'audio',
    color: '#ffc800',
    io: 'Stereo Mix',
    clips: [
      {
        id: 'dlg-1',
        name: 'dlg_scene1_take1.wav',
        startTime: 2.25,         // 150px / ~66.67 pps
        duration: 2.7,           // 180px
        color: '#ffc800',
        waveformPath: 'M0,40 L20,30 L40,60 L60,20 L80,50 L120,40 L160,50 L180,40',
      },
    ],
    subTracks: [
      {
        id: 'dlg-sub-1', name: 'dlg_scene1', type: 'audio', color: '#ffc800', io: 'Stereo Mix', clips: [],
      },
      {
        id: 'dlg-sub-2', name: 'dlg_scene2', type: 'audio', color: '#ffc800', io: 'Stereo Mix', clips: [],
      },
    ],
  },
  {
    id: 'music',
    name: 'Music',
    type: 'audio',
    color: '#00f0ff',
    io: 'Stereo Mix',
    clips: [
      {
        id: 'music-1',
        name: 'bgm_cyber_city_loop',
        startTime: 0.75,
        duration: 12,
        color: '#00f0ff',
      },
    ],
    subTracks: [
      {
        id: 'music-sub-1', name: 'bgm_main_loop', type: 'audio', color: '#00f0ff', io: 'Stereo Mix', clips: [],
      },
    ],
  },
  {
    id: 'amb',
    name: 'AMB',
    type: 'audio',
    color: '#b500ff',
    io: 'Stereo Mix',
    clips: [
      {
        id: 'amb-1',
        name: 'neon_rain_ambience',
        startTime: 5.25,
        duration: 6,
        color: '#b500ff',
        waveformPath: 'M0,40 Q100,50 200,30 T400,40',
      },
    ],
    subTracks: [
      {
        id: 'amb-sub-1', name: 'neon_city_rain', type: 'audio', color: '#b500ff', io: 'Stereo Mix', clips: [],
      },
      {
        id: 'amb-sub-2', name: 'distant_traffic', type: 'audio', color: '#b500ff', io: 'Stereo Mix', clips: [],
      },
    ],
  },
  {
    id: 'foley',
    name: 'Foley',
    type: 'audio',
    color: '#b500ff',
    io: 'Input 1-2',
    clips: [
      {
        id: 'foley-1',
        name: 'step_01',
        startTime: 1.8,
        duration: 0.9,
        color: '#b500ff',
        waveformPath: 'M0,40 L16,24 L32,56 L40,32 L48,64 L60,40',
      },
      {
        id: 'foley-2',
        name: 'step_02',
        startTime: 3.0,
        duration: 0.9,
        color: '#b500ff',
        waveformPath: 'M0,40 L8,48 L24,16 L40,64 L60,40',
      },
    ],
    subTracks: [
      {
        id: 'foley-sub-1', name: 'footsteps', type: 'audio', color: '#b500ff', io: 'Input 1-2', clips: [],
      },
    ],
  },
  {
    id: 'sfx',
    name: 'SFX',
    type: 'audio',
    color: '#39ff14',
    io: 'Aux 5-6',
    clips: [
      {
        id: 'sfx-1',
        name: 'laser_shot.wav',
        startTime: 9,
        duration: 3.75,
        color: '#39ff14',
        waveformPath: 'M0,40 L30,40 L45,8 L60,72 L75,32 L90,48 L120,36 L180,44 L250,40 Z',
      },
    ],
    subTracks: [
      {
        id: 'sfx-sub-1', name: 'laser_shot', type: 'audio', color: '#39ff14', io: 'Aux 5-6', clips: [],
      },
      {
        id: 'sfx-sub-2', name: 'explosion', type: 'audio', color: '#39ff14', io: 'Aux 5-6', clips: [],
      },
    ],
  },
  {
    id: 'cinematic',
    name: 'Cinematic',
    type: 'audio',
    color: '#00f0ff',
    io: 'Aux 7-8',
    clips: [
      {
        id: 'cine-1',
        name: 'synth_sweep_01.wav',
        startTime: 12.75,
        duration: 6,
        color: '#00f0ff',
      },
    ],
    subTracks: [
      {
        id: 'cine-sub-1', name: 'impact_boom', type: 'audio', color: '#00f0ff', io: 'Aux 7-8', clips: [],
      },
    ],
  },
];
