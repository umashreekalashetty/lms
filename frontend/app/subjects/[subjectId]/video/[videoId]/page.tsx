'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import YouTube from 'react-youtube';
import debounce from 'lodash.debounce';
import apiClient from '@/lib/apiClient';
import { useVideoStore } from '@/store/videoStore';
import { useAuthStore } from '@/store/authStore';

export default function VideoPage() {
  const params = useParams();
  const router = useRouter();
  const { setCurrentVideo, currentVideo, updateProgress } = useVideoStore();
  const { isAuthenticated } = useAuthStore();
  
  const [player, setPlayer] = useState<any>(null);
  const [error, setError] = useState('');
  const [isLocked, setIsLocked] = useState(false);
  
  const lastPositionRef = useRef(0);
  const PROGRESS_INTERVAL = 5000; // Send progress every 5 seconds

  // Debounced save progress
  const saveProgress = useRef(
    debounce(async (position: number) => {
      try {
        await apiClient.post(`/progress/videos/${params.videoId}`, {
          last_position_seconds: position,
        });
      } catch (err) {
        console.error('Failed to save progress:', err);
      }
    }, 1000)
  ).current;

  useEffect(() => {
    async function loadVideo() {
      if (!isAuthenticated) {
        router.push('/auth/login');
        return;
      }

      try {
        const response = await apiClient.get(`/videos/${params.videoId}`);
        const videoData = response.data.data;
        
        setCurrentVideo(videoData);
        lastPositionRef.current = videoData.last_position_seconds || 0;
      } catch (err: any) {
        if (err.response?.status === 403) {
          setIsLocked(true);
          setError(err.response?.data?.error || 'Video is locked');
        } else {
          setError(err.response?.data?.error || 'Failed to load video');
        }
      }
    }

    loadVideo();

    // Cleanup on unmount
    return () => {
      if (lastPositionRef.current > 0) {
        saveProgress(lastPositionRef.current);
      }
    };
  }, [params.videoId, router, setCurrentVideo, isAuthenticated]);

  // Auto-save progress periodically
  useEffect(() => {
    const interval = setInterval(() => {
      if (player && lastPositionRef.current > 0) {
        saveProgress(lastPositionRef.current);
      }
    }, PROGRESS_INTERVAL);

    return () => clearInterval(interval);
  }, [player, saveProgress]);

  const onReady = (event: any) => {
    setPlayer(event.target);
    // Seek to last position
    if (lastPositionRef.current > 0) {
      event.target.seekTo(lastPositionRef.current);
    }
  };

  const onStateChange = (event: any) => {
    // Video ended
    if (event.data === 0) {
      handleVideoComplete();
    }
    
    // Update position while playing
    if (event.data === 1) { // Playing
      const currentPosition = player.getCurrentTime();
      lastPositionRef.current = currentPosition;
      updateProgress(currentPosition);
    }
  };

  const handleVideoComplete = async () => {
    try {
      // Mark as completed
      await apiClient.post(`/progress/videos/${params.videoId}`, {
        last_position_seconds: currentVideo?.duration_seconds || 0,
      });

      updateProgress(currentVideo?.duration_seconds || 0, true);

      // Navigate to next video if exists
      if (currentVideo?.next_video_id) {
        setTimeout(() => {
          router.push(`/subjects/${params.subjectId}/video/${currentVideo.next_video_id}`);
        }, 2000);
      }
    } catch (err) {
      console.error('Failed to mark as completed:', err);
    }
  };

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 0,
      controls: 1,
      rel: 0,
    },
  };

  if (isLocked) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center max-w-md p-8">
          <h2 className="text-2xl font-bold mb-4">🔒 Video Locked</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => router.back()}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (error || !currentVideo) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Error</h2>
          <p className="text-gray-600 mb-6">{error || 'Video not found'}</p>
          <button
            onClick={() => router.push(`/subjects/${params.subjectId}`)}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Back to Subject
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Video Player */}
      <div className="flex-1 bg-black relative">
        <YouTube
          videoId={extractYouTubeId(currentVideo.youtube_url)}
          opts={opts}
          onReady={onReady}
          onStateChange={onStateChange}
          className="absolute inset-0 w-full h-full"
          iframeClassName="w-full h-full"
        />
      </div>

      {/* Video Info */}
      <div className="p-6 border-t">
        <h1 className="text-2xl font-bold mb-2">{currentVideo.title}</h1>
        {currentVideo.description && (
          <p className="text-gray-600 mb-4">{currentVideo.description}</p>
        )}
        
        <div className="flex items-center gap-4 text-sm text-gray-500">
          {currentVideo.is_completed && (
            <span className="text-green-600 font-medium">✓ Completed</span>
          )}
          {currentVideo.next_video_id && (
            <button
              onClick={() => router.push(`/subjects/${params.subjectId}/video/${currentVideo.next_video_id}`)}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Next Video →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// Helper function to extract YouTube video ID
function extractYouTubeId(url: string): string {
  const patterns = [
    /youtu\.be\/([a-zA-Z0-9_-]+)/,
    /youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }

  return url;
}
