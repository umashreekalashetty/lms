'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import apiClient from '@/lib/apiClient';
import { useSidebarStore, Section } from '@/store/sidebarStore';
import Link from 'next/link';

export default function SubjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const router = useRouter();
  const subjectId = params.subjectId as string;
  
  const { sections, setSections, currentVideoId, setCurrentVideoId } = useSidebarStore();
  const [isLoading, setIsLoading] = useState(true);
  const [subjectTitle, setSubjectTitle] = useState('');

  useEffect(() => {
    async function loadSubjectTree() {
      try {
        const response = await apiClient.get(`/subjects/${subjectId}/tree`);
        const { subject, sections: sectionsData } = response.data.data;
        
        setSubjectTitle(subject.title);
        setSections(sectionsData);
      } catch (error) {
        console.error('Failed to load subject:', error);
        router.push('/subjects');
      } finally {
        setIsLoading(false);
      }
    }

    loadSubjectTree();
  }, [subjectId, router, setSections]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-80 bg-gray-50 border-r overflow-y-auto flex-shrink-0">
        <div className="p-4 border-b">
          <h2 className="font-bold text-lg">{subjectTitle}</h2>
          <Link 
            href="/subjects" 
            className="text-sm text-blue-600 hover:underline mt-1 block"
          >
            ← Back to Subjects
          </Link>
        </div>

        <div className="p-4 space-y-4">
          {sections.map((section) => (
            <div key={section.id}>
              <h3 className="font-semibold text-gray-700 mb-2">{section.title}</h3>
              <ul className="space-y-1">
                {section.videos.map((video) => (
                  <li key={video.id}>
                    <Link
                      href={`/subjects/${subjectId}/video/${video.id}`}
                      className={`block p-2 rounded text-sm ${
                        currentVideoId === video.id
                          ? 'bg-blue-100 text-blue-700 font-medium'
                          : 'hover:bg-gray-100'
                      } ${!video.is_completed && video.last_position_seconds! > 0 ? 'border-l-4 border-blue-500 pl-1' : ''}`}
                      onClick={() => setCurrentVideoId(video.id)}
                    >
                      <div className="flex items-start justify-between">
                        <span className="flex-1">{video.title}</span>
                        {video.is_completed && (
                          <span className="text-green-600 text-xs ml-1">✓</span>
                        )}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-white">
        {children}
      </main>
    </div>
  );
}
