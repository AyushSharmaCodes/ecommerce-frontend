import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { GalleryVideo } from "@/types";
import { toast } from "sonner";

interface GalleryVideoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  video?: GalleryVideo | null;
}

export function GalleryVideoDialog({
  open,
  onOpenChange,
  video,
}: GalleryVideoDialogProps) {
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    youtubeUrl: "",
    title: "",
    description: "",
  });
  const [extractedId, setExtractedId] = useState("");

  useEffect(() => {
    if (video) {
      setFormData({
        youtubeUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
        title: video.title || "",
        description: video.description || "",
      });
      setExtractedId(video.youtubeId);
    } else if (!open) {
      // Reset form when dialog closes
      setFormData({
        youtubeUrl: "",
        title: "",
        description: "",
      });
      setExtractedId("");
    }
  }, [video, open]);

  // Extract YouTube ID from URL
  const extractYouTubeId = (url: string): string => {
    if (!url) return "";

    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /^([a-zA-Z0-9_-]{11})$/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return url;
  };

  const handleUrlChange = (url: string) => {
    setFormData({ ...formData, youtubeUrl: url });
    const id = extractYouTubeId(url);
    setExtractedId(id);
  };

  const mutation = useMutation({
    mutationFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const { galleryVideoStorage } = await import("@/lib/localStorage");

      const videoData = {
        youtubeId: extractedId,
        title: formData.title,
        description: formData.description,
      };

      if (video) {
        galleryVideoStorage.update(video.id, videoData);
      } else {
        galleryVideoStorage.create(videoData);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["gallery-videos"] });
      toast.success(
        video ? "Video updated successfully" : "Video added successfully"
      );
      onOpenChange(false);
    },
    onError: () => {
      toast.error(video ? "Failed to update video" : "Failed to add video");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!extractedId) {
      toast.error("Please enter a valid YouTube URL");
      return;
    }

    if (!formData.title.trim()) {
      toast.error("Title is required");
      return;
    }

    mutation.mutate();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {video ? "Edit Video" : "Add New Video"}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-120px)] pr-4">
          <form onSubmit={handleSubmit} className="space-y-6 py-2">
            {/* Video Preview */}
            {extractedId && (
              <div className="space-y-2 border rounded-lg p-4 bg-muted/30">
                <Label className="text-base font-semibold">Video Preview</Label>
                <div className="aspect-video rounded-md overflow-hidden bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${extractedId}`}
                    title="Video preview"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Video URL */}
            {!video && (
              <div className="space-y-4 border rounded-lg p-4">
                <h3 className="text-base font-semibold">YouTube Video URL</h3>

                <div className="space-y-2">
                  <Label htmlFor="youtubeUrl">
                    YouTube URL <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="youtubeUrl"
                    value={formData.youtubeUrl}
                    onChange={(e) => handleUrlChange(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    required
                  />
                  <p className="text-sm text-muted-foreground">
                    Paste the full YouTube URL (e.g.,
                    https://www.youtube.com/watch?v=dQw4w9WgXcQ)
                  </p>
                </div>
              </div>
            )}

            {/* Video Information */}
            <div className="space-y-4 border rounded-lg p-4">
              <h3 className="text-base font-semibold">Video Information</h3>

              <div className="space-y-2">
                <Label htmlFor="title">
                  Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Enter video title"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Enter video description"
                  rows={4}
                />
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button onClick={handleSubmit} disabled={mutation.isPending}>
                {mutation.isPending
                  ? "Saving..."
                  : video
                  ? "Update Video"
                  : "Add Video"}
              </Button>
            </div>
          </form>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
