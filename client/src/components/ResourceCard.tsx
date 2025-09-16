import { Play, FileText, Headphones, Clock, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'audio' | 'article' | 'guide';
  duration?: string;
  language: string;
  tags: string[];
  rating?: number;
  thumbnail?: string;
}

interface ResourceCardProps {
  resource: Resource;
  onView?: (resource: Resource) => void;
  onFavorite?: (resource: Resource) => void;
  isFavorited?: boolean;
}

export function ResourceCard({ resource, onView, onFavorite, isFavorited = false }: ResourceCardProps) {
  const getTypeIcon = () => {
    switch (resource.type) {
      case 'video':
        return <Play className="h-4 w-4" />;
      case 'audio':
        return <Headphones className="h-4 w-4" />;
      case 'article':
        return <FileText className="h-4 w-4" />;
      case 'guide':
        return <FileText className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeColor = () => {
    switch (resource.type) {
      case 'video':
        return 'bg-red-500/10 text-red-700 dark:text-red-300';
      case 'audio':
        return 'bg-purple-500/10 text-purple-700 dark:text-purple-300';
      case 'article':
        return 'bg-blue-500/10 text-blue-700 dark:text-blue-300';
      case 'guide':
        return 'bg-green-500/10 text-green-700 dark:text-green-300';
      default:
        return 'bg-gray-500/10 text-gray-700 dark:text-gray-300';
    }
  };

  return (
    <Card className="group hover-elevate cursor-pointer transition-all duration-200" onClick={() => onView?.(resource)}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className={`gap-1 text-xs ${getTypeColor()}`}>
                {getTypeIcon()}
                {resource.type}
              </Badge>
              {resource.duration && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {resource.duration}
                </div>
              )}
            </div>
            <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
              {resource.title}
            </CardTitle>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className={`h-8 w-8 ${isFavorited ? 'text-yellow-500' : 'text-muted-foreground'}`}
            onClick={(e) => {
              e.stopPropagation();
              onFavorite?.(resource);
            }}
            data-testid="button-favorite"
          >
            <Star className={`h-4 w-4 ${isFavorited ? 'fill-current' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {resource.description}
        </p>

        <div className="flex flex-wrap gap-1">
          {resource.tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs px-2 py-0.5">
              {tag}
            </Badge>
          ))}
          {resource.tags.length > 3 && (
            <Badge variant="outline" className="text-xs px-2 py-0.5">
              +{resource.tags.length - 3}
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {resource.language}
            </Badge>
            {resource.rating && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                {resource.rating.toFixed(1)}
              </div>
            )}
          </div>
          <Button size="sm" data-testid="button-view-resource">
            View Resource
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}