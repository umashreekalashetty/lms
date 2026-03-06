'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/apiClient';
import Link from 'next/link';

interface Subject {
  id: number;
  title: string;
  slug: string;
  description: string | null;
}

export default function SubjectsPage() {
  const router = useRouter();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadSubjects() {
      try {
        const response = await apiClient.get('/subjects');
        setSubjects(response.data.data);
      } catch (err: any) {
        setError('Failed to load subjects');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }

    loadSubjects();
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-xl">Loading subjects...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Available Subjects</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => (
            <Link
              key={subject.id}
              href={`/subjects/${subject.id}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
            >
              <h2 className="text-2xl font-bold mb-2 text-blue-600">{subject.title}</h2>
              {subject.description && (
                <p className="text-gray-600 mb-4">{subject.description}</p>
              )}
              <span className="text-blue-500 hover:text-blue-700 font-medium">
                Start Learning →
              </span>
            </Link>
          ))}
        </div>

        {subjects.length === 0 && (
          <div className="text-center text-gray-500 mt-12">
            No subjects available yet.
          </div>
        )}
      </div>
    </div>
  );
}
