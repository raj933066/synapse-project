import { useState } from "react";
import { MessageCircle, ThumbsUp, Flag, MoreHorizontal, User, Shield, Heart } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface Reply {
  id: string;
  content: string;
  author: string;
  isVolunteer?: boolean;
  isAnonymous?: boolean;
  timestamp: string;
  likes: number;
  isLiked?: boolean;
}

interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  isAnonymous?: boolean;
  isVolunteer?: boolean;
  timestamp: string;
  tags: string[];
  likes: number;
  replies: Reply[];
  status: 'open' | 'closed';
  isLiked?: boolean;
}

interface ForumPostProps {
  post: Post;
  onLike?: (postId: string) => void;
  onReply?: (postId: string, content: string) => void;
  onReport?: (postId: string) => void;
  onLikeReply?: (postId: string, replyId: string) => void;
  showReplies?: boolean;
}

export function ForumPost({ post, onLike, onReply, onReport, onLikeReply, showReplies = true }: ForumPostProps) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [expandedReplies, setExpandedReplies] = useState(false);

  const handleSubmitReply = () => {
    if (replyContent.trim()) {
      onReply?.(post.id, replyContent);
      setReplyContent('');
      setShowReplyForm(false);
    }
  };

  const getAuthorDisplay = (author: string, isAnonymous?: boolean, isVolunteer?: boolean) => {
    if (isAnonymous) {
      return "Anonymous";
    }
    return author;
  };

  const getAuthorAvatar = (author: string, isAnonymous?: boolean) => {
    if (isAnonymous) {
      return <Shield className="h-4 w-4 text-muted-foreground" />;
    }
    return <User className="h-4 w-4 text-muted-foreground" />;
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-primary/10">
                {getAuthorAvatar(post.author, post.isAnonymous)}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-medium text-sm">
                  {getAuthorDisplay(post.author, post.isAnonymous, post.isVolunteer)}
                </span>
                {post.isVolunteer && (
                  <Badge variant="secondary" className="gap-1 text-xs bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                    <Heart className="h-3 w-3" />
                    Volunteer
                  </Badge>
                )}
                {post.isAnonymous && (
                  <Badge variant="outline" className="gap-1 text-xs">
                    <Shield className="h-3 w-3" />
                    Anonymous
                  </Badge>
                )}
                <span className="text-xs text-muted-foreground">
                  {post.timestamp}
                </span>
              </div>
              
              <h3 className="font-semibold text-lg mt-1 line-clamp-2">
                {post.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Badge 
              variant={post.status === 'open' ? 'default' : 'secondary'}
              className="text-xs"
            >
              {post.status}
            </Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8" data-testid="button-post-menu">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onReport?.(post.id)} data-testid="menu-report">
                  <Flag className="h-4 w-4 mr-2" />
                  Report Post
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="prose prose-sm max-w-none dark:prose-invert">
          <p className="text-foreground whitespace-pre-wrap">
            {post.content}
          </p>
        </div>

        <div className="flex flex-wrap gap-1">
          {post.tags.map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs px-2 py-0.5 hover-elevate cursor-pointer">
              #{tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className={`gap-1 hover-elevate ${post.isLiked ? 'text-red-600' : ''}`}
              onClick={() => onLike?.(post.id)}
              data-testid="button-like-post"
            >
              <ThumbsUp className={`h-4 w-4 ${post.isLiked ? 'fill-current' : ''}`} />
              {post.likes}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="gap-1 hover-elevate"
              onClick={() => setShowReplyForm(!showReplyForm)}
              data-testid="button-reply"
            >
              <MessageCircle className="h-4 w-4" />
              {post.replies.length} {post.replies.length === 1 ? 'Reply' : 'Replies'}
            </Button>
          </div>
        </div>

        {showReplyForm && (
          <div className="border-t pt-4">
            <div className="space-y-3">
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="Share your thoughts or support..."
                className="w-full p-3 text-sm border rounded-lg bg-background resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
                rows={3}
                data-testid="textarea-reply"
              />
              <div className="flex justify-end gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowReplyForm(false)}
                  data-testid="button-cancel-reply"
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleSubmitReply}
                  disabled={!replyContent.trim()}
                  data-testid="button-submit-reply"
                >
                  Reply
                </Button>
              </div>
            </div>
          </div>
        )}

        {showReplies && post.replies.length > 0 && (
          <div className="border-t pt-4">
            <div className="space-y-4">
              {(expandedReplies ? post.replies : post.replies.slice(0, 3)).map((reply, index) => (
                <div key={reply.id} className="flex items-start gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-muted">
                      {getAuthorAvatar(reply.author, reply.isAnonymous)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-sm">
                        {getAuthorDisplay(reply.author, reply.isAnonymous, reply.isVolunteer)}
                      </span>
                      {reply.isVolunteer && (
                        <Badge variant="secondary" className="gap-1 text-xs bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                          <Heart className="h-3 w-3" />
                          Volunteer
                        </Badge>
                      )}
                      <span className="text-xs text-muted-foreground">
                        {reply.timestamp}
                      </span>
                    </div>
                    
                    <p className="text-sm text-foreground whitespace-pre-wrap">
                      {reply.content}
                    </p>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`gap-1 text-xs h-auto p-1 hover-elevate ${reply.isLiked ? 'text-red-600' : ''}`}
                      onClick={() => onLikeReply?.(post.id, reply.id)}
                      data-testid={`button-like-reply-${index}`}
                    >
                      <ThumbsUp className={`h-3 w-3 ${reply.isLiked ? 'fill-current' : ''}`} />
                      {reply.likes}
                    </Button>
                  </div>
                </div>
              ))}
              
              {post.replies.length > 3 && !expandedReplies && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpandedReplies(true)}
                  className="text-primary hover:text-primary/80"
                  data-testid="button-show-more-replies"
                >
                  Show {post.replies.length - 3} more replies
                </Button>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}