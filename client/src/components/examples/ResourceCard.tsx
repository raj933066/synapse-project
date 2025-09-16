import { ResourceCard } from '../ResourceCard';
import { useState } from 'react';

export default function ResourceCardExample() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const sampleResources = [
    {
      id: '1',
      title: 'Mindfulness Meditation for Anxiety',
      description: 'A guided meditation session designed to help reduce anxiety and promote relaxation. Learn breathing techniques and mindfulness practices.',
      type: 'audio' as const,
      duration: '15 min',
      language: 'English',
      tags: ['anxiety', 'meditation', 'mindfulness', 'relaxation'],
      rating: 4.8
    },
    {
      id: '2',
      title: 'Understanding Depression: A Student Guide',
      description: 'Comprehensive guide about depression symptoms, coping strategies, and when to seek help. Written specifically for college students.',
      type: 'article' as const,
      duration: '8 min read',
      language: 'English',
      tags: ['depression', 'mental health', 'students', 'coping'],
      rating: 4.6
    },
    {
      id: '3',
      title: 'Stress Management Techniques',
      description: 'Learn practical stress management techniques including time management, relaxation exercises, and healthy coping mechanisms.',
      type: 'video' as const,
      duration: '12 min',
      language: 'Hindi',
      tags: ['stress', 'management', 'techniques', 'wellness'],
      rating: 4.7
    }
  ];

  const toggleFavorite = (resource: any) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(resource.id)) {
        newFavorites.delete(resource.id);
      } else {
        newFavorites.add(resource.id);
      }
      return newFavorites;
    });
  };

  return (
    <div className="p-4 space-y-4">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sampleResources.map(resource => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            isFavorited={favorites.has(resource.id)}
            onView={(resource) => console.log('View resource:', resource.title)}
            onFavorite={toggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}