import { useState, useMemo, memo } from "react";
import { useAuthStore } from "@/store/authStore";
import { commentStorage } from "@/lib/localStorage";
import { Comment } from "@/types";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Trash2,
  Reply,
  MessageSquare,
  Edit2,
  Check,
  X,
  Flag,
} from "lucide-react";
import { toast } from "sonner";
import { format, differenceInMinutes } from "date-fns";

interface BlogCommentsProps {
  blogId: string;
}

type SortOption = "newest" | "oldest" | "most-replies";

const FLAG_REASONS = [
  "Spam or misleading",
  "Harassment or hate speech",
  "Inappropriate content",
  "Off-topic",
  "Other",
];

export const BlogComments = ({ blogId }: BlogCommentsProps) => {
  const { user, isAuthenticated } = useAuthStore();
  const [comments, setComments] = useState<Comment[]>(
    commentStorage.getByBlogId(blogId)
  );
  const [newComment, setNewComment] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [flaggingId, setFlaggingId] = useState<string | null>(null);
  const [flagReason, setFlagReason] = useState("");
  const commentsPerPage = 10;

  const handleSubmitComment = () => {
    if (!isAuthenticated || !user) {
      toast.error("Please log in to comment");
      return;
    }

    if (!user?.email || user.email.trim() === "") {
      toast.error("Email Required", {
        description:
          "Please add your email address in profile settings before commenting.",
      });
      return;
    }

    if (!newComment.trim()) {
      toast.error("Comment cannot be empty");
      return;
    }

    const comment = commentStorage.create({
      blogId,
      userId: user.id,
      userName: user.name,
      content: newComment.trim(),
    });

    setComments([...comments, comment]);
    setNewComment("");
    toast.success("Comment added successfully");
  };

  const handleSubmitReply = (parentId: string) => {
    if (!isAuthenticated || !user) {
      toast.error("Please log in to reply");
      return;
    }

    const content = replyContent[parentId] || "";
    if (!content.trim()) {
      toast.error("Reply cannot be empty");
      return;
    }

    const reply = commentStorage.create({
      blogId,
      userId: user.id,
      userName: user.name,
      content: content.trim(),
      parentId,
    });

    setComments([...comments, reply]);
    setReplyContent((prev) => {
      const newState = { ...prev };
      delete newState[parentId];
      return newState;
    });
    setReplyingTo(null);
    toast.success("Reply added successfully");
  };

  const handleEditComment = (commentId: string, content: string) => {
    if (!user) return;

    const comment = comments.find((c) => c.id === commentId);
    if (!comment) return;

    if (comment.userId !== user.id) {
      toast.error("You can only edit your own comments");
      return;
    }

    const minutesSincePost = differenceInMinutes(
      new Date(),
      new Date(comment.createdAt)
    );
    if (minutesSincePost > 15) {
      toast.error("Comments can only be edited within 15 minutes of posting");
      return;
    }

    if (!content.trim()) {
      toast.error("Comment cannot be empty");
      return;
    }

    const updated = commentStorage.update(commentId, content.trim());
    if (updated) {
      setComments(comments.map((c) => (c.id === commentId ? updated : c)));
      setEditingId(null);
      setEditContent("");
      toast.success("Comment updated");
    }
  };

  const handleDeleteComment = (commentId: string) => {
    if (!user) return;

    const comment = comments.find((c) => c.id === commentId);
    if (!comment) return;

    // Only allow deletion by comment owner or admin
    if (comment.userId !== user.id && user.role !== "admin") {
      toast.error("You can only delete your own comments");
      return;
    }

    commentStorage.delete(commentId);
    setComments(comments.filter((c) => c.id !== commentId));
    toast.success("Comment deleted");
  };

  const handleFlag = (commentId: string) => {
    if (!user) {
      toast.error("Please log in to flag comments");
      return;
    }

    if (!flagReason) {
      toast.error("Please select a reason");
      return;
    }

    const result = commentStorage.flag(commentId, flagReason, user.id);
    if (result) {
      setComments(comments.map((c) => (c.id === commentId ? result : c)));
      setFlaggingId(null);
      setFlagReason("");
      toast.success("Comment flagged for review");
    }
  };

  const canEdit = (comment: Comment): boolean => {
    if (!user || comment.userId !== user.id) return false;
    const minutesSincePost = differenceInMinutes(
      new Date(),
      new Date(comment.createdAt)
    );
    return minutesSincePost <= 15;
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getReplies = (commentId: string) =>
    comments.filter((c) => c.parentId === commentId);

  const sortedComments = useMemo(() => {
    const topLevel = comments.filter((c) => !c.parentId);

    switch (sortBy) {
      case "oldest":
        return topLevel.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
      case "most-replies":
        return topLevel.sort(
          (a, b) => getReplies(b.id).length - getReplies(a.id).length
        );
      case "newest":
      default:
        return topLevel.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }
  }, [comments, sortBy]);

  const totalPages = Math.ceil(sortedComments.length / commentsPerPage);
  const paginatedComments = sortedComments.slice(
    (currentPage - 1) * commentsPerPage,
    currentPage * commentsPerPage
  );

  const CommentItem = memo(
    ({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) => {
      const replies = getReplies(comment.id);
      const isOwner = user?.id === comment.userId;
      const isAdmin = user?.role === "admin";
      const canDelete = isOwner || isAdmin;
      const isEditing = editingId === comment.id;

      return (
        <div className={isReply ? "ml-12" : ""}>
          <Card className="p-4 mb-4">
            <div className="flex items-start gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {getInitials(comment.userName)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold text-foreground">
                      {comment.userName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {format(
                        new Date(comment.createdAt),
                        "MMM d, yyyy h:mm a"
                      )}
                      {comment.updatedAt && " (edited)"}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {isAuthenticated && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setReplyingTo(
                            replyingTo === comment.id ? null : comment.id
                          )
                        }
                      >
                        <Reply className="h-4 w-4 mr-1" />
                        Reply
                      </Button>
                    )}
                    {canEdit(comment) && !isEditing && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingId(comment.id);
                          setEditContent(comment.content);
                        }}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    )}
                    {isAuthenticated && !isOwner && !comment.isFlagged && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setFlaggingId(comment.id)}
                      >
                        <Flag className="h-4 w-4" />
                      </Button>
                    )}
                    {canDelete && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteComment(comment.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>

                {isEditing ? (
                  <div className="space-y-2">
                    <Textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      rows={3}
                    />
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() =>
                          handleEditComment(comment.id, editContent)
                        }
                      >
                        <Check className="h-4 w-4 mr-1" />
                        Save
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingId(null);
                          setEditContent("");
                        }}
                      >
                        <X className="h-4 w-4 mr-1" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-foreground whitespace-pre-wrap">
                    {comment.content}
                  </p>
                )}

                {replyingTo === comment.id && (
                  <div className="mt-4 space-y-2">
                    <Textarea
                      key={`reply-${comment.id}`}
                      placeholder="Write your reply..."
                      value={replyContent[comment.id] || ""}
                      onChange={(e) =>
                        setReplyContent((prev) => ({
                          ...prev,
                          [comment.id]: e.target.value,
                        }))
                      }
                      rows={3}
                      autoFocus
                    />
                    <div className="flex gap-2">
                      <Button onClick={() => handleSubmitReply(comment.id)}>
                        Submit Reply
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setReplyingTo(null);
                          setReplyContent((prev) => {
                            const newState = { ...prev };
                            delete newState[comment.id];
                            return newState;
                          });
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
          {replies.length > 0 && (
            <div className="space-y-2">
              {replies.map((reply) => (
                <CommentItem key={reply.id} comment={reply} isReply />
              ))}
            </div>
          )}
        </div>
      );
    }
  );

  return (
    <section className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">
            Comments ({comments.length})
          </h2>
        </div>
        {sortedComments.length > 0 && (
          <Select
            value={sortBy}
            onValueChange={(value: SortOption) => setSortBy(value)}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="most-replies">Most Replies</SelectItem>
            </SelectContent>
          </Select>
        )}
      </div>

      {isAuthenticated ? (
        <Card className="p-4 mb-6">
          <Textarea
            placeholder="Share your thoughts..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            rows={4}
            className="mb-4"
          />
          <Button onClick={handleSubmitComment}>Post Comment</Button>
        </Card>
      ) : (
        <Card className="p-6 mb-6 text-center">
          <p className="text-muted-foreground">
            Please log in to leave a comment
          </p>
        </Card>
      )}

      <div className="space-y-2">
        {paginatedComments.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No comments yet. Be the first to comment!
          </p>
        ) : (
          paginatedComments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-8 flex justify-center">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className={
                    currentPage === 1
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      onClick={() => setCurrentPage(page)}
                      isActive={currentPage === page}
                      className="cursor-pointer"
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                )
              )}
              <PaginationItem>
                <PaginationNext
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  className={
                    currentPage === totalPages
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}

      <Dialog open={!!flaggingId} onOpenChange={() => setFlaggingId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Flag Comment</DialogTitle>
            <DialogDescription>
              Please select a reason for flagging this comment. Our moderators
              will review it.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <RadioGroup value={flagReason} onValueChange={setFlagReason}>
              {FLAG_REASONS.map((reason) => (
                <div key={reason} className="flex items-center space-x-2">
                  <RadioGroupItem value={reason} id={reason} />
                  <Label htmlFor={reason} className="cursor-pointer">
                    {reason}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setFlaggingId(null);
                setFlagReason("");
              }}
            >
              Cancel
            </Button>
            <Button onClick={() => flaggingId && handleFlag(flaggingId)}>
              Submit Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};
