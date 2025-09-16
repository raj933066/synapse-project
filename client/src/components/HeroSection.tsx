import { MessageCircle, Calendar, Users, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@assets/generated_images/Mental_wellness_hero_background_af79900f.png";

interface HeroSectionProps {
  onStartChat?: () => void;
  onBookAppointment?: () => void;
  onJoinCommunity?: () => void;
  onTakeScreening?: () => void;
}

export function HeroSection({ onStartChat, onBookAppointment, onJoinCommunity, onTakeScreening }: HeroSectionProps) {
  const features = [
    {
      icon: MessageCircle,
      title: "AI Support Chat",
      description: "24/7 confidential mental health assistance",
      action: onStartChat,
      testId: "button-start-chat"
    },
    {
      icon: Calendar,
      title: "Book Counseling",
      description: "Schedule sessions with licensed professionals",
      action: onBookAppointment,
      testId: "button-book-appointment"
    },
    {
      icon: Users,
      title: "Peer Support",
      description: "Connect with others in a safe community",
      action: onJoinCommunity,
      testId: "button-join-community"
    }
  ];

  return (
    <div className="relative">
      {/* Hero Background */}
      <div 
        className="relative bg-gradient-to-br from-primary/20 via-primary/10 to-transparent"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(6, 182, 212, 0.05) 100%), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/60 to-background/80"></div>
        
        <div className="relative container px-4 py-24 mx-auto">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Privacy Badge */}
            <div className="flex justify-center">
              <div className="flex items-center gap-2 bg-background/60 backdrop-blur-sm border rounded-full px-4 py-2">
                <Shield className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Completely Confidential & Stigma-Free</span>
              </div>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
                Your Mental Health
                <span className="block text-primary">Matters</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Access confidential mental health support, AI-powered assistance, and peer communities designed specifically for students.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 h-auto"
                onClick={onStartChat}
                data-testid="button-hero-start-chat"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Start Confidential Chat
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="text-lg px-8 py-6 h-auto bg-background/60 backdrop-blur-sm"
                onClick={onTakeScreening}
                data-testid="button-hero-screening"
              >
                Take Mental Health Screening
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="container px-4 py-16 mx-auto">
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="hover-elevate cursor-pointer group" onClick={feature.action}>
              <CardContent className="p-6 text-center space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
                <Button variant="ghost" size="sm" data-testid={feature.testId} className="w-full">
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}