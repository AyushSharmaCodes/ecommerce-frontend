import { useState, useEffect } from 'react';
import { commentStorage, blogStorage } from '@/lib/localStorage';
import { Comment } from '@/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Flag, Trash2, CheckCircle, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

export default function FlaggedCommentsManagement() {
  const [flaggedComments, setFlaggedComments] = useState<Comment[]>([]);

  useEffect(() => {
    loadFlaggedComments();
  }, []);

  const loadFlaggedComments = () => {
    setFlaggedComments(commentStorage.getFlagged());
  };

  const handleUnflag = (commentId: string) => {
    const result = commentStorage.unflag(commentId);
    if (result) {
      loadFlaggedComments();
      toast.success('Comment approved');
    }
  };

  const handleDelete = (commentId: string) => {
    if (commentStorage.delete(commentId)) {
      loadFlaggedComments();
      toast.success('Comment deleted');
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getBlogTitle = (blogId: string) => {
    const blog = blogStorage.getById(blogId);
    return blog?.title || 'Unknown Blog';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Flagged Comments</h1>
          <p className="text-muted-foreground mt-2">
            Review and moderate flagged comments
          </p>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-2">
          <Flag className="h-4 w-4 mr-2" />
          {flaggedComments.length} Flagged
        </Badge>
      </div>

      <div className="space-y-4">
        {flaggedComments.length === 0 ? (
          <Card className="p-8 text-center">
            <CheckCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No flagged comments to review</p>
          </Card>
        ) : (
          flaggedComments.map(comment => (
            <Card key={comment.id} className="p-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {getInitials(comment.userName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-foreground">{comment.userName}</p>
                        <Badge variant="destructive">
                          <Flag className="h-3 w-3 mr-1" />
                          Flagged
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        Posted: {format(new Date(comment.createdAt), 'MMM d, yyyy h:mm a')}
                      </p>
                      <p className="text-foreground whitespace-pre-wrap bg-muted p-3 rounded-md">
                        {comment.content}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-destructive/10 border border-destructive/20 rounded-md p-3">
                  <div className="flex items-start gap-2">
                    <Flag className="h-4 w-4 text-destructive mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-destructive mb-1">
                        Flag Reason: {comment.flagReason}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Flagged on {format(new Date(comment.flaggedAt || ''), 'MMM d, yyyy h:mm a')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t">
                  <Link 
                    to={`/blog/${comment.blogId}`}
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    View in blog: {getBlogTitle(comment.blogId)}
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleUnflag(comment.id)}
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Approve
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(comment.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
