import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { GalleryFolder } from "@/types";

interface GalleryFolderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  folder: GalleryFolder | null;
  onSave: (folder: Partial<GalleryFolder>) => void;
}

export function GalleryFolderDialog({
  open,
  onOpenChange,
  folder,
  onSave,
}: GalleryFolderDialogProps) {
  const [formData, setFormData] = useState<Partial<GalleryFolder>>({
    title: "",
    description: "",
    images: [],
  });

  useEffect(() => {
    if (folder) {
      setFormData(folder);
    } else {
      setFormData({
        title: "",
        description: "",
        images: [],
      });
    }
  }, [folder, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title?.trim()) {
      alert("Folder title is required");
      return;
    }

    onSave({
      ...formData,
      id: folder?.id,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">
            {folder ? "Edit Folder" : "Create New Folder"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4 border rounded-lg p-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              Folder Information
            </h3>

            <div className="space-y-2">
              <Label htmlFor="title">
                Folder Title <span className="text-red-600">*</span>
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="e.g., Goshala Images, Event Photos"
                required
              />
              <p className="text-xs text-muted-foreground">
                Give your folder a descriptive name
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                value={formData.description || ""}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Add a brief description for this folder"
                rows={3}
                className="resize-none"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              {folder ? "Update Folder" : "Create Folder"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
