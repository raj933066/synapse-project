import { ForumPost } from '../ForumPost';
import { useState } from 'react';

export default function ForumPostExample() {
  const [posts, setPosts] = useState([
    {
      id: '1',
      title: 'Struggling with exam anxiety - any tips?',
      content: 'I\'ve been having severe anxiety before exams lately. My heart races, I can\'t focus, and sometimes I feel like I might panic. Has anyone else experienced this? What helped you cope?\n\nI\'ve tried some breathing exercises but they don\'t seem to work when I\'m really anxious. Looking for any advice or support.',
      author: 'Student_2024',
      isAnonymous: true,
      timestamp: '2 hours ago',
      tags: ['anxiety', 'exams', 'coping', 'support'],
      likes: 12,
      status: 'open' as const,
      isLiked: false,
      replies: [
        {
          id: 'r1',
          content: 'I understand exactly what you\'re going through. Progressive muscle relaxation helped me a lot. Try tensing and then releasing each muscle group - it can help calm your body when breathing exercises aren\'t enough.',
          author: 'Sarah M.',
          isVolunteer: true,
          timestamp: '1 hour ago',
          likes: 8,
          isLiked: false
        },
        {
          id: 'r2', 
          content: 'Same here! What really helped me was talking to a counselor through the campus mental health services. They taught me some cognitive techniques that made a huge difference.',
          author: 'Anonymous',
          isAnonymous: true,
          timestamp: '45 minutes ago',
          likes: 5,
          isLiked: true
        },
        {
          id: 'r3',
          content: 'You\'re not alone in this. Consider trying the 5-4-3-2-1 grounding technique: 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste. It helps bring you back to the present moment.',
          author: 'Dr. Johnson',
          isVolunteer: true,
          timestamp: '30 minutes ago',
          likes: 15,
          isLiked: false
        }
      ]
    }
  ]);

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const handleReply = (postId: string, content: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? {
            ...post,
            replies: [...post.replies, {
              id: `r${Date.now()}`,
              content,
              author: 'You',
              isAnonymous: false,
              timestamp: 'just now',
              likes: 0,
              isLiked: false
            }]
          }
        : post
    ));
  };

  const handleLikeReply = (postId: string, replyId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? {
            ...post,
            replies: post.replies.map(reply =>
              reply.id === replyId
                ? { ...reply, isLiked: !reply.isLiked, likes: reply.isLiked ? reply.likes - 1 : reply.likes + 1 }
                : reply
            )
          }
        : post
    ));
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      {posts.map(post => (
        <ForumPost
          key={post.id}
          post={post}
          onLike={handleLike}
          onReply={handleReply}
          onReport={(id) => console.log('Report post:', id)}
          onLikeReply={handleLikeReply}
        />
      ))}
    </div>
  );
}