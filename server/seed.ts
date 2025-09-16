import { storage } from './storage';
import type { InsertCounselor, InsertResource } from '@shared/schema';

export async function seedDatabase() {
  try {
    // Create sample counselors
    const counselors: InsertCounselor[] = [
      {
        name: 'Dr. Sarah Johnson',
        title: 'Licensed Clinical Psychologist',
        specialties: ['Anxiety', 'Depression', 'Student Life'],
        rating: 49, // 4.9 out of 5.0
        availableHours: {
          monday: ['9:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          tuesday: ['9:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          wednesday: ['9:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          thursday: ['9:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          friday: ['9:00', '10:00', '11:00', '14:00', '15:00']
        }
      },
      {
        name: 'Dr. Michael Chen',
        title: 'Licensed Counselor',
        specialties: ['Stress Management', 'Academic Pressure', 'Relationships'],
        rating: 48, // 4.8 out of 5.0
        availableHours: {
          monday: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00'],
          tuesday: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00'],
          wednesday: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00'],
          thursday: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00'],
          friday: ['10:00', '11:00', '14:00', '15:00', '16:00']
        }
      },
      {
        name: 'Dr. Priya Sharma',
        title: 'Clinical Psychologist',
        specialties: ['Cultural Issues', 'Identity', 'Family Dynamics'],
        rating: 49, // 4.9 out of 5.0
        availableHours: {
          monday: ['9:00', '10:00', '11:00', '13:00', '14:00', '15:00'],
          tuesday: ['9:00', '10:00', '11:00', '13:00', '14:00', '15:00'],
          wednesday: ['9:00', '10:00', '11:00', '13:00', '14:00', '15:00'],
          thursday: ['9:00', '10:00', '11:00', '13:00', '14:00', '15:00'],
          friday: ['9:00', '10:00', '11:00', '13:00', '14:00']
        }
      }
    ];

    // Create sample mental health resources
    const resources: InsertResource[] = [
      {
        title: 'Mindfulness Meditation for Anxiety',
        description: 'A guided meditation session designed to help reduce anxiety and promote relaxation. Learn breathing techniques and mindfulness practices that can be used anywhere.',
        type: 'audio',
        duration: '15 min',
        language: 'en',
        tags: ['anxiety', 'meditation', 'mindfulness', 'relaxation'],
        rating: 48,
        url: 'https://example.com/audio/mindfulness-anxiety'
      },
      {
        title: 'Understanding Depression: A Student Guide',
        description: 'Comprehensive guide about depression symptoms, coping strategies, and when to seek help. Written specifically for college students facing academic and social pressures.',
        type: 'article',
        duration: '8 min read',
        language: 'en',
        tags: ['depression', 'mental health', 'students', 'coping', 'education'],
        rating: 46,
        url: 'https://example.com/articles/depression-student-guide'
      },
      {
        title: 'Stress Management Techniques',
        description: 'Learn practical stress management techniques including time management, relaxation exercises, and healthy coping mechanisms for academic and personal challenges.',
        type: 'video',
        duration: '12 min',
        language: 'en',
        tags: ['stress', 'management', 'techniques', 'wellness', 'coping'],
        rating: 47,
        url: 'https://example.com/videos/stress-management'
      },
      {
        title: 'चिंता प्रबंधन और शांति की तकनीकें',
        description: 'चिंता को कम करने और मानसिक शांति पाने के लिए प्रभावी तकनीकें। यह गाइड छात्रों के लिए विशेष रूप से तैयार की गई है।',
        type: 'guide',
        duration: '10 min read',
        language: 'hi',
        tags: ['anxiety', 'management', 'peace', 'students', 'hindi'],
        rating: 45,
        url: 'https://example.com/guides/anxiety-management-hindi'
      },
      {
        title: 'Sleep Hygiene for Better Mental Health',
        description: 'Understanding the connection between sleep and mental health. Learn techniques to improve sleep quality and establish healthy sleep habits.',
        type: 'article',
        duration: '6 min read',
        language: 'en',
        tags: ['sleep', 'mental health', 'wellness', 'habits', 'health'],
        rating: 44,
        url: 'https://example.com/articles/sleep-hygiene'
      },
      {
        title: 'Building Resilience in College',
        description: 'Strategies for developing emotional resilience during your college years. Learn how to bounce back from setbacks and build mental strength.',
        type: 'video',
        duration: '18 min',
        language: 'en',
        tags: ['resilience', 'college', 'emotional health', 'strength', 'students'],
        rating: 49,
        url: 'https://example.com/videos/building-resilience'
      }
    ];

    console.log('🌱 Seeding database...');
    
    // Seed counselors
    console.log('Creating counselors...');
    for (const counselor of counselors) {
      await storage.createCounselor(counselor);
    }

    // Seed resources
    console.log('Creating resources...');
    for (const resource of resources) {
      await storage.createResource(resource);
    }

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

// Remove unused function