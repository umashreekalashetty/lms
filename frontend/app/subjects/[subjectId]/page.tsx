'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import apiClient from '@/lib/apiClient';
import Link from 'next/link';

interface Section {
  id: number;
  title: string;
  order_index: number;
  videos: Video[];
}

interface Video {
  id: number;
  title: string;
  youtube_url: string;
  order_index: number;
  is_completed: boolean;
  last_position_seconds: number;
}

export default function SubjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [sections, setSections] = useState<Section[]>([]);
  const [subjectTitle, setSubjectTitle] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadSubjectDetail() {
      try {
        // First check if user is authenticated
        const token = localStorage.getItem('accessToken');
        if (!token) {
          router.push('/auth/login');
          return;
        }

        // Load the subject tree (includes sections and videos)
        const response = await apiClient.get(`/subjects/${params.subjectId}/tree`);
        const { subject, sections: sectionsData } = response.data.data;
        
        setSubjectTitle(subject.title);
        setSections(sectionsData);
      } catch (err: any) {
        console.error('Failed to load subject:', err);
        if (err.response?.status === 401) {
          router.push('/auth/login');
        } else {
          setError('Failed to load subject details');
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadSubjectDetail();
  }, [params.subjectId, router]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center text-red-600">
          <h2 className="text-2xl font-bold mb-4">Error</h2>
          <p>{error}</p>
          <button
            onClick={() => router.push('/subjects')}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Back to Subjects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link 
            href="/subjects" 
            className="text-blue-600 hover:underline mb-2 inline-block"
          >
            ← Back to Subjects
          </Link>
          <h1 className="text-4xl font-bold text-gray-900">{subjectTitle}</h1>
        </div>

        <div className="space-y-6">
          {sections.map((section) => (
            <div key={section.id} className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">{section.title}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {section.videos.map((video) => (
                  <Link
                    key={video.id}
                    href={`/subjects/${params.subjectId}/video/${video.id}`}
                    className="flex items-start gap-3 p-4 border rounded-lg hover:bg-blue-50 hover:border-blue-300 transition group"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 group-hover:text-blue-700">
                        {video.title}
                      </h3>
                      {video.is_completed ? (
                        <span className="text-green-600 text-sm mt-1 flex items-center gap-1">
                          ✓ Completed
                        </span>
                      ) : video.last_position_seconds > 0 ? (
                        <span className="text-blue-600 text-sm mt-1">
                          In Progress ({Math.round(video.last_position_seconds / 60)} min)
                        </span>
                      ) : (
                        <span className="text-gray-500 text-sm mt-1">
                          Not started
                        </span>
                      )}
                    </div>
                    <div className="text-gray-400 group-hover:text-blue-600">
                      ▶
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {sections.length === 0 && (
          <div className="text-center text-gray-500 mt-12">
            No content available for this subject yet.
          </div>
        )}
      </div>
    </div>
  );
}
