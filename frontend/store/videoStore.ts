import { create } from 'zustand';

interface Video {
  id: number;
  section_id: number;
  title: string;
  description: string | null;
  youtube_url: string;
  order_index: number;
  duration_seconds: number | null;
  is_completed?: boolean;
  last_position_seconds?: number;
  next_video_id?: number | null;
  previous_video_id?: number | null;
}

interface VideoState {
  currentVideo: Video | null;
  isLoading: boolean;
  error: string | null;
  setCurrentVideo: (video: Video | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  updateProgress: (position: number, isCompleted?: boolean) => void;
}

export const useVideoStore = create<VideoState>((set) => ({
  currentVideo: null,
  isLoading: false,
  error: null,

  setCurrentVideo: (video: Video | null) => {
    set({ currentVideo: video, error: null });
  },

  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },

  setError: (error: string | null) => {
    set({ error, isLoading: false });
  },

  updateProgress: (position: number, isCompleted?: boolean) => {
    set((state) => ({
      currentVideo: state.currentVideo
        ? {
            ...state.currentVideo,
            last_position_seconds: position,
            is_completed: isCompleted ?? state.currentVideo.is_completed,
          }
        : null,
    }));
  },
}));
