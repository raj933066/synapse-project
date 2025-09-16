import { useState } from "react";
import { Switch, Route, Link, useLocation } from "wouter";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { ChatInterface } from "./ChatInterface";
import { MentalHealthScreening } from "./MentalHealthScreening";
import { AppointmentBooking } from "./AppointmentBooking";
import { ResourceCard } from "./ResourceCard";
import { ForumPost } from "./ForumPost";
import { AdminDashboard } from "./AdminDashboard";
import { CrisisModal } from "./CrisisModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { MessageCircle, Calendar, Users, BookOpen, BarChart3, Search, Filter, Heart } from "lucide-react";

export function MainApp() {
  const [location, setLocation] = useLocation();
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [language, setLanguage] = useState('EN');
  const [showCrisisModal, setShowCrisisModal] = useState(false);

  // Mock data for resources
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

  // Mock forum post
  const sampleForumPost = {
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
      }
    ]
  };

  const navigation = [
    { path: '/', label: 'Home', icon: Heart },
    { path: '/chat', label: 'AI Support', icon: MessageCircle },
    { path: '/screening', label: 'Assessment', icon: BarChart3 },
    { path: '/booking', label: 'Book Session', icon: Calendar },
    { path: '/resources', label: 'Resources', icon: BookOpen },
    { path: '/community', label: 'Community', icon: Users },
    { path: '/admin', label: 'Admin', icon: BarChart3 }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header
        isAnonymous={isAnonymous}
        currentLanguage={language}
        onMenuClick={() => console.log('Menu clicked')}
        onLanguageClick={() => setLanguage(lang => lang === 'EN' ? 'HI' : 'EN')}
      />

      <main className="flex-1">
        <Switch>
          <Route path="/">
            <div>
              <HeroSection
                onStartChat={() => setLocation('/chat')}
                onBookAppointment={() => setLocation('/booking')}
                onJoinCommunity={() => setLocation('/community')}
                onTakeScreening={() => setLocation('/screening')}
              />
              
              {/* Quick Actions */}
              <div className="container px-4 py-12 mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold mb-2">Quick Access</h2>
                  <p className="text-muted-foreground">Get the support you need right away</p>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                  {navigation.slice(1, 5).map((item, index) => (
                    <Card key={index} className="hover-elevate cursor-pointer group" onClick={() => setLocation(item.path)}>
                      <CardContent className="p-6 text-center space-y-3">
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                          <item.icon className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="font-semibold">{item.label}</h3>
                        <Button variant="ghost" size="sm" className="w-full">
                          Access Now
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </Route>

          <Route path="/chat">
            <div className="container px-4 py-8 mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2">AI Mental Health Support</h1>
                <p className="text-muted-foreground">Confidential support available 24/7</p>
                <div className="flex justify-center gap-2 mt-4">
                  <Badge variant="outline" className="gap-1">
                    <MessageCircle className="h-3 w-3" />
                    Confidential
                  </Badge>
                  <Badge variant="outline">24/7 Available</Badge>
                  {isAnonymous && <Badge variant="secondary">Anonymous Mode</Badge>}
                </div>
              </div>
              
              <ChatInterface
                onCrisisDetected={() => setShowCrisisModal(true)}
                onBookCounseling={() => setLocation('/booking')}
              />
            </div>
          </Route>

          <Route path="/screening">
            <div className="container px-4 py-8 mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2">Mental Health Assessment</h1>
                <p className="text-muted-foreground">Confidential screening to better understand your mental health</p>
              </div>
              
              <div className="flex justify-center gap-4 mb-8">
                <Button 
                  onClick={() => setLocation('/screening/phq9')}
                  className="gap-2"
                >
                  PHQ-9 Depression Screening
                </Button>
                <Button 
                  onClick={() => setLocation('/screening/gad7')}
                  variant="outline"
                  className="gap-2"
                >
                  GAD-7 Anxiety Screening
                </Button>
              </div>
            </div>
          </Route>

          <Route path="/screening/:type">
            {(params) => (
              <div className="container px-4 py-8 mx-auto">
                <div className="text-center mb-8">
                  <Button 
                    variant="ghost"
                    onClick={() => setLocation('/screening')}
                    className="mb-4"
                  >
                    ← Back to Screening Options
                  </Button>
                </div>
                
                <MentalHealthScreening
                  type={params.type === 'phq9' ? 'PHQ-9' : 'GAD-7'}
                  onComplete={(score, riskLevel) => {
                    console.log(`Screening complete: ${score} (${riskLevel})`);
                    if (riskLevel === 'high') {
                      setShowCrisisModal(true);
                    }
                  }}
                />
              </div>
            )}
          </Route>

          <Route path="/booking">
            <div className="container px-4 py-8 mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2">Book Counseling Session</h1>
                <p className="text-muted-foreground">Schedule a session with our licensed mental health professionals</p>
              </div>
              
              <AppointmentBooking
                onBookingComplete={(details) => console.log('Booking completed:', details)}
              />
            </div>
          </Route>

          <Route path="/resources">
            <div className="container px-4 py-8 mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2">Mental Health Resources</h1>
                <p className="text-muted-foreground">Educational content, guides, and tools for your wellbeing</p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-2xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search resources..." 
                    className="pl-10"
                    data-testid="input-search-resources"
                  />
                </div>
                <Button variant="outline" className="gap-2">
                  <Filter className="h-4 w-4" />
                  Filter
                </Button>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sampleResources.map(resource => (
                  <ResourceCard
                    key={resource.id}
                    resource={resource}
                    onView={(resource) => console.log('View resource:', resource.title)}
                    onFavorite={(resource) => console.log('Favorite:', resource.title)}
                  />
                ))}
              </div>
            </div>
          </Route>

          <Route path="/community">
            <div className="container px-4 py-8 mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2">Peer Support Community</h1>
                <p className="text-muted-foreground">Connect with others in a safe, moderated environment</p>
              </div>
              
              <div className="max-w-4xl mx-auto space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Community Guidelines</CardTitle>
                      <Badge variant="outline">Moderated 24/7</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    This is a safe space for peer support. Please be respectful, avoid sharing personal identifying information, 
                    and remember that this community is not a substitute for professional mental health care.
                  </CardContent>
                </Card>
                
                <ForumPost
                  post={sampleForumPost}
                  onLike={(postId) => console.log('Like post:', postId)}
                  onReply={(postId, content) => console.log('Reply to post:', postId, content)}
                  onReport={(postId) => console.log('Report post:', postId)}
                  onLikeReply={(postId, replyId) => console.log('Like reply:', postId, replyId)}
                />
              </div>
            </div>
          </Route>

          <Route path="/admin">
            <div className="container px-4 py-8 mx-auto">
              <AdminDashboard />
            </div>
          </Route>
        </Switch>
      </main>

      {/* Navigation Bar for larger screens */}
      <div className="hidden md:block fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur border-t border-border">
        <div className="container px-4 py-3 mx-auto">
          <div className="flex justify-center space-x-8">
            {navigation.map((item, index) => (
              <Button
                key={index}
                variant={location === item.path ? "default" : "ghost"}
                size="sm"
                onClick={() => setLocation(item.path)}
                className="gap-2"
                data-testid={`nav-${item.path.replace('/', '') || 'home'}`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Anonymous Mode Toggle */}
      <div className="fixed top-20 right-4 z-40">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsAnonymous(!isAnonymous)}
          className="gap-2 bg-background/80 backdrop-blur"
          data-testid="button-toggle-anonymous"
        >
          Anonymous: {isAnonymous ? 'ON' : 'OFF'}
        </Button>
      </div>

      <CrisisModal open={showCrisisModal} onOpenChange={setShowCrisisModal} />

      {/* Footer */}
      <footer className="bg-muted/50 border-t border-border mt-20 mb-16 md:mb-0">
        <div className="container px-4 py-12 mx-auto">
          <div className="text-center space-y-4">
            <div className="flex justify-center items-center gap-2 mb-4">
              <Heart className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Synapse</span>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Synapse provides stigma-free, confidential mental health support for students. 
              Remember: this platform is not a substitute for emergency services or professional crisis intervention.
            </p>
            <Separator className="my-6" />
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary">Privacy Policy</a>
              <a href="#" className="hover:text-primary">Terms of Service</a>
              <a href="#" className="hover:text-primary">Crisis Resources</a>
              <a href="#" className="hover:text-primary">Contact Support</a>
            </div>
            <p className="text-xs text-muted-foreground">
              If you are in crisis, please call 988 (Suicide & Crisis Lifeline) or 911 immediately.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}