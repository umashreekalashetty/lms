import { create } from 'zustand';

export interface VideoItem {
  id: number;
  section_id: number;
  title: string;
  description: string | null;
  youtube_url: string;
  order_index: number;
  duration_seconds: number | null;
  is_completed?: boolean;
  last_position_seconds?: number;
}

export interface Section {
  id: number;
  subject_id: number;
  title: string;
  order_index: number;
  videos: VideoItem[];
}

interface SidebarState {
  isOpen: boolean;
  sections: Section[];
  currentVideoId: number | null;
  toggle: () => void;
  setSections: (sections: Section[]) => void;
  setCurrentVideoId: (videoId: number | null) => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  isOpen: true,
  sections: [],
  currentVideoId: null,

  toggle: () => set((state) => ({ isOpen: !state.isOpen })),

  setSections: (sections: Section[]) => {
    set({ sections });
  },

  setCurrentVideoId: (videoId: number | null) => {
    set({ currentVideoId: videoId });
  },
}));
